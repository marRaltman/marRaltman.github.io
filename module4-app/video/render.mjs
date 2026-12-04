// Renders video/ad.html to video/artistic-intelligence-ad.mp4 using Google Chrome.
//   node video/render.mjs              -> make the MP4
//   node video/render.mjs --preview    -> open the ad in Chrome with a Play button (with sound)
//   node video/render.mjs --stills 1,5,12   -> save PNG frames at those seconds (for checking)
// Needs Node 22+ and Google Chrome (or Microsoft Edge). No packages to install.
import { spawn } from "node:child_process";
import { existsSync, writeFileSync, mkdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pageUrl = pathToFileURL(join(here, "ad.html")).href;
const outFile = join(here, "artistic-intelligence-ad.mp4");
const args = process.argv.slice(2);

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/chromium",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) { console.error("Couldn't find Chrome. Set CHROME_PATH to your chrome.exe."); process.exit(1); }

const flags = ["--allow-file-access-from-files", "--autoplay-policy=no-user-gesture-required"];
if (args[0] === "--preview") {
  spawn(browser, [...flags, "--user-data-dir=" + mkdtempSync(join(tmpdir(), "ai-ad-")), "--new-window", pageUrl], { detached: true, stdio: "ignore" }).unref();
  console.log("Opened the preview in Chrome. Press Play.");
  process.exit(0);
}

const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(browser, ["--headless=new", `--remote-debugging-port=${port}`, ...flags,
  "--user-data-dir=" + mkdtempSync(join(tmpdir(), "ai-ad-")), "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const quit = (code) => { try { chrome.kill(); } catch {} process.exit(code); };

let page;
for (let i = 0; i < 75 && !page; i++) {
  try { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {}
  if (!page) await sleep(200);
}
if (!page) { console.error("Chrome didn't start."); quit(1); }

const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let seq = 0; const waiting = new Map();
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") console.error("Page error:", d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
};
const send = (method, params = {}) => new Promise((r) => { const id = ++seq; waiting.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const run = async (expression) => {
  const res = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (res.result?.exceptionDetails) throw new Error(res.result.exceptionDetails.exception?.description || res.result.exceptionDetails.text);
  return res.result?.result?.value;
};

try {
  await send("Runtime.enable");
  await send("Page.navigate", { url: pageUrl });
  for (let i = 0; i < 100; i++) { if (await run("!!window.AD")) break; await sleep(100); }
  const info = await run("AD.ready");
  console.log(`Length: ${info.total.toFixed(1)} s`);
  console.log("Voices:", info.voices.join(", "));
  if (info.gains) console.log("Voice boost (x):", info.gains.slice(1).join(", "));
  console.log("Scenes:", info.scenes.map(([n, s, d]) => `${n} ${s}s (+${d}s)`).join(" · "));

  if (args[0] === "--stills") {
    const dir = join(here, "stills"); mkdirSync(dir, { recursive: true });
    for (const s of (args[1] || "1,5,8,12,16,21,25,29").split(",").map(Number)) {
      const b64 = await run(`AD.drawFrame(${s}); document.getElementById("c").toDataURL("image/png").split(",")[1]`);
      writeFileSync(join(dir, `t${String(s).padStart(2, "0")}.png`), Buffer.from(b64, "base64"));
    }
    console.log("Saved stills to", dir);
    quit(0);
  }

  console.log("Rendering… (about a minute)");
  const size = await run(`AD.renderMp4().then((u) => { window.__mp4 = u; return u.length; })`);
  const parts = [];
  for (let i = 0; i < size; i += 4_000_000) {
    const b64 = await run(`(() => { const u = window.__mp4.subarray(${i}, ${i + 4_000_000}); let s = ""; for (let k = 0; k < u.length; k += 32768) s += String.fromCharCode.apply(null, u.subarray(k, k + 32768)); return btoa(s); })()`);
    parts.push(Buffer.from(b64, "base64"));
  }
  writeFileSync(outFile, Buffer.concat(parts));
  console.log(`Saved ${outFile} (${(size / 1e6).toFixed(1)} MB)`);
  quit(0);
} catch (e) {
  console.error("Render failed:", e.message);
  quit(1);
}
