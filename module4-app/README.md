# Artistic Intelligence (AI)

**Artistic Intelligence** ("AI" for short, and not that kind of AI) is a planner for craft and DIY projects that also gives you a small creative task every day.

This folder is a MGMT 342 Module 4 project with four parts:

| Part | Where it is |
| --- | --- |
| Web app | [`app/index.html`](app/index.html) |
| Website (landing page) | [`web-page.html`](web-page.html), built from [`web-page.md`](web-page.md) |
| Video (37-second ad) | [`video/artistic-intelligence-ad.mp4`](video/artistic-intelligence-ad.mp4), script in [`ad-script.md`](ad-script.md) |
| Business case | **[`business-case.md`](business-case.md)** (one-page summary), with details in [`problem.md`](problem.md), [`evidence.md`](evidence.md), and [`solution.md`](solution.md) |

---

## How to run the web app

The app is plain HTML, CSS, and JavaScript. There's nothing to install and no build step.

### Option 1: open the file (easiest)

1. Unzip the `module4-app` folder.
2. Open the `app` folder.
3. Double-click **`index.html`**. It opens in your web browser (Chrome, Edge, Safari, or Firefox).

### Option 2: run it on your phone

Your phone and computer need to be on the same Wi-Fi.

1. Open a terminal in the `module4-app` folder and start a small local web server. Either command works:
   ```
   python -m http.server 8000
   ```
   ```
   npx serve -l 8000
   ```
2. Find your computer's local IP address. On Windows, run `ipconfig` and look for "IPv4 Address" (for example, `192.168.1.23`). On a Mac, hold Option and click the Wi-Fi icon.
3. On your phone, open `http://<that-address>:8000/app/` (for example, `http://192.168.1.23:8000/app/`).

To see the phone layout on a computer instead, open the app in Chrome, press **F12**, and click the phone icon (Toggle device toolbar).

### Option 3: online

If the site is published on GitHub Pages, the app is at `https://marraltman.github.io/module4-app/app/`.

### Quick tour for testing

1. **Sign up** with any email. Use one ending in `.edu` to see the free student plan. A backup email is required, and it has to be different from the main one.
2. Go to **Notebook → Demo tools → Load sample data**. This fills in two projects and a supply shelf.
3. **Projects:** open a plan. Supplies that are already on your shelf show **Have ✓**, and the rest show **Need to buy** with a cost total. Steps have time ranges and drying time, and there's a deadline check.
4. **+ Import → Try a sample post → Read the post.** It pulls the supplies and steps out of a social media caption and suggests a level. Choose private or shared, then save.
5. **Notebook → Fill a 30-day streak**, then go to **Spark** to see the level-up check-in. Try "Not yet."
6. **Notebook → Sign out**, then sign back in with your **backup** email (the "after graduation" case).

---

## What the app does

| Screen | What you can do | Problem it answers (`problem.md`) |
| --- | --- | --- |
| **Spark** | One Sketch (~5 min), Study (~30 min), and Masterpiece (a weekend or longer) task each day. "Something else" swaps a task. "I made it" logs it with an optional photo. Shows your streak, and the next step of your top project. | Blank-page freeze, all-or-nothing thinking, wrong difficulty |
| **Projects** | Add projects and rank them by priority. Each one has a supply list checked against your shelf, the cost of what you still need to buy, steps with low–high time ranges plus drying or waiting time, and a deadline check (On track / Tight / Late). | No clear supply list, time is a guess, costs creep, too many projects at once |
| **Library** | Starter tasks, tasks other users shared, and your own tasks. Filter by level, save any task as a project, set your tasks to private or shared, and report a shared task. | Where tasks come from |
| **Import** | Paste a craft post's caption. The app pulls out the title, supplies, and steps, suggests a level and a craft, and you fix anything before saving. | Turning social posts into usable instructions (modeled on the recipe app Osta) |
| **Shelf** | Log the supplies you own, see a shopping list across all your projects, and tap "Got it" to move an item onto your shelf. | Buying things you already own |
| **Notebook** | A five-week streak calendar, a private photo gallery, your account (main and backup email, plan), and demo tools. | Seeing progress add up |

**Rules the app follows** (from the interview decisions in [`CLAUDE.md`](CLAUDE.md)):

- **Not social media.** There's no feed, likes, comments, following, ads, or promoted posts. Only tasks can be shared, and only if you choose to.
- **Leveling up is never automatic.** After 30 days in a row, the app asks. "Not yet" means it asks again in 30 days.
- **Price.** A one-time purchase of $4.99, free with a `.edu` email. The backup email keeps your account and free access after graduation.

## What's real and what's simulated in this prototype

| Feature | In this prototype |
| --- | --- |
| Accounts | Saved only in this browser. No emails are sent, and there's no password. Anyone can sign in with the main or backup email. |
| `.edu` free plan | Checks that the email ends in `.edu`. It doesn't verify the address. |
| Payment | Not built. Non-`.edu` accounts are shown as "unlocked." |
| Post import | Reads pasted caption text with simple rules, not real AI and not a live link. The real app would take posts from the phone's share button. |
| Shared library | The "Shared by a user" tasks are sample data. Your shared tasks are saved only on your device. |
| Photos | Shrunk and stored in the browser. If storage fills up, the entry is saved without the photo. |
| Data | Everything is in the browser's `localStorage`. Clearing site data or using a private window starts you over. |

## Files

```
module4-app/
├── README.md          this file
├── app/
│   ├── index.html     app shell and bottom tab bar
│   ├── app.css        styles (same colors and fonts as web-page.html)
│   ├── app.js         screens, saving, import parser, streaks, level-up
│   ├── library.js     starter tasks, sample shared tasks, sample post
│   └── screenshots/   phone-size screenshots
├── video/
│   ├── artistic-intelligence-ad.mp4   the 37-second ad (vertical, 1080 x 1920)
│   ├── ad.html        the ad, drawn frame by frame in code (open with --preview to watch)
│   ├── render.mjs     turns ad.html into the MP4 using Chrome
│   ├── assets/        app screenshots used in the ad
│   ├── voice/         voice clips (see voice/RECORDING.md)
│   └── lib/           mp4-muxer (MIT license), packs video and audio into the MP4
├── web-page.html      landing page
├── web-page.md        landing page copy
├── ad-script.md       ad script
├── business-case.md   business case: one-page summary
├── problem.md         business case: the problem
├── evidence.md        business case: evidence
├── solution.md        what the app does, mapped to the problem
└── CLAUDE.md          project decisions and rules for the agent
```

The fonts load from Google Fonts. Without internet, the app still works and falls back to system fonts.

## The video

- **Watch it:** open `video/artistic-intelligence-ad.mp4`. It's 37 seconds, vertical, with captions, in my own voice.
- **Re-make it** (for example, after recording new voice lines): from the `module4-app` folder, run `node video/render.mjs`. You need Node 22 or newer and Google Chrome. There's nothing to install.
- **Preview with a Play button:** run `node video/render.mjs --preview`.

The ad opens as a fake tech ad, then turns into a fashion-magazine editorial (our own magazine, "Artistic Intelligence, The Making Issue"). It ends on a cover that reads "Creativity has never needed a headline." The colors come from a moodboard: burgundy, rust, olive, and deep teal on warm parchment. The whole thing is drawn in code, with no stock footage. The soundtrack (synth hum, record-scratch, runway beat) is also generated in code. The "Introducing… AI" line is the Windows text-to-speech voice, on purpose.

## Screenshots

| Spark | Projects | Import |
| --- | --- | --- |
| ![Daily Spark with level-up check-in](app/screenshots/spark.png) | ![Project plan with supplies and steps](app/screenshots/projects.png) | ![Post import review](app/screenshots/import.png) |

| Library | Shelf | Notebook |
| --- | --- | --- |
| ![Task library](app/screenshots/library.png) | ![Supply shelf and shopping list](app/screenshots/shelf.png) | ![Streak calendar and gallery](app/screenshots/notebook.png) |

## How it was built

Built with Claude Code (an AI coding agent) from the plan in `solution.md` and the decisions in `CLAUDE.md`. The agent wrote the app, then tested it in a headless browser: it signed up, imported a post, built a project, logged a task, ran the 30-day level-up, and signed in with the backup email. It also checked every screen at phone width (375 px) for layout problems.
