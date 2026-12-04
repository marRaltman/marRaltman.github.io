# Module 4 Work Log

## November 17, 2026

### What I worked on

**1. Set up Module 4**
- Created the `module4-app/` folder in my GitHub repo with `CLAUDE.md`, `problem.md`, `evidence.md`, `solution.md`, `web-page.md`, and `ad-script.md`.
- Started with a sewing and upcycling planner idea, then widened it to any craft or DIY project.

**2. Named and shaped the app**
- Named it **Artistic Intelligence**, or **AI** for short, a play on "artificial intelligence."
- The app has two parts:
  - **My Projects:** my own projects, with a supply shelf (have vs. need to buy), step timeline with drying time, budget view, and priority ranking.
  - **Daily Spark:** a small creative task every day at three levels: **Sketch** (~5 min), **Study** (~30 min), **Masterpiece** (a weekend or longer).

**3. Interview: filled in the gaps**

I answered five questions about what was missing or vague:

| Question | My decision |
| --- | --- |
| Where do daily tasks come from? | A pre-written starter list, tasks other users share, and social media posts imported into the app. Imports pull out the supplies and steps and turn them into an organized task, like the recipe app **Osta** does for recipes. |
| Who decides a task's level? Private or shared? | When you import a post, you choose private or shared. The app suggests a level and you can change it. |
| How social is it? | A private notebook with a shared task library. No algorithm, feed, promoted posts, or monetized accounts. |
| How does it get harder? | Never automatically. After about 30 days in a row, it asks if you want to level up. "Not yet" means it asks again in 30 days. |
| How does it make money? | One-time purchase. Free with a valid `.edu` email. Sign-up asks for a main and a backup email so students keep their account (and free access) after graduation. |

**4. Researched Osta**
- Osta's App Store listing says it imports recipes from Instagram, TikTok, and websites. Reviews say TikTok imports are less reliable, so my app should let users fix an import by hand.
- Added Osta to `solution.md` and `evidence.md` as the model for the import feature. Unlike Osta, my app has no ads or subscription.

**5. Wrote the web page and ad copy**
- Web page section heading: **"Infinite creative muses, one app."**
- Made **"Not that kind of AI."** the hook in the hero and the attention getter in the first 7 seconds of the ad.

**6. Built and published the landing page**
- Designed it like a magazine issue ("Issue 04 · The Making Issue") mixed with an app website: a cover, feature spreads with phone screens of the app, an "Editor's note" on privacy, and pricing cards.
- Live at: https://marraltman.github.io/module4-app/web-page.html

### Pushed to GitHub today
1. Original Module 4 files
2. Artistic Intelligence rewrite
3. Interview decisions and Osta reference
4. Landing page (`web-page.html`), new heading, and ad hook

### Still to do
- [ ] **Ad video:** film or animate the 30-second script in `ad-script.md`.
- [ ] **Evidence:** run the survey, do 2–3 interviews, write my own story, and compare existing apps (`evidence.md`).
- [ ] **Check sources:** confirm the two studies (Kaimal et al. 2016; Conner et al. 2018).
- [ ] **Decide:** which phones the app is for (download buttons say iPhone and Android), and the one-time price.
- [ ] **Ad:** add importing posts to the main cut and put the pricing line on the end card.

## December 1, 2026

### What I worked on

**1. Checked the project against the assignment**
- Compared the folder to the four graded parts: web app, website, video, and business case (75 points each). The website was mostly done, the business case was about half done, and the web app and video hadn't been started.

**2. Built the web app (`app/index.html`)**
- Six screens: Daily Spark, My Projects, Import, Library, Supply Shelf, and Notebook. Runs in any browser on a computer or phone, with nothing to install.
- Follows the interview decisions: no feed, likes, or ads; leveling up is never automatic; free with a `.edu` email; a backup email keeps the account after graduation.
- Tested every main feature in a browser and checked every screen at phone width. Wrote a README with how to run it, what's real versus simulated, and screenshots.

**3. Connected the website to the app**
- Pointed the landing page's download and sign-up buttons to the web app.

**4. Made the 30-second video ad (`video/artistic-intelligence-ad.mp4`)**
- Fully animated in code, with a computer voice for the "Introducing… AI" joke and placeholder voices for my lines.
- Redirected the look from my website's style to a high-fashion magazine editorial, using our own magazine name, "Artistic Intelligence, The Making Issue."
- Added post importing to the main cut and the pricing line to the final cover. Captioned for viewers on mute.

### Pushed to GitHub today
- Nothing. Saved locally only.

## December 3, 2026

### What I worked on

**1. Revised the ad**
- Rewrote the "Unfinished" scene with my own examples (a thrift-store chair, a sketched landscape painting, two glue guns) and gave it more time so the captions can be read.
- Changed the import scene to a Percy Jackson UV resin paperweight post, and retook the app screenshot so the phone matches the post.
- Later, switched the import post to a light-up cardboard Riptide (Percy Jackson's sword), based on RAD Builds' YouTube tutorial and credited to them. It's also now the app's "Try a sample post."
- New cover: "Creativity has never needed a headline." New tagline: "Make something today, and make today SOMETHING." Last line: "The only AI that makes you an artist." Added "$4.99 once" to the cover.

**2. New color scheme from my moodboard**
- Pantone Red Riding Hood (burgundy), Rust, Green Envy (olive), and Deep Teal on warm parchment. More classy and elegant than the old black, white, and hot pink, but still a fashion magazine.
- Applied to the ad, the landing page (including dark mode), and the web app. Retook every screenshot.

**3. Business case**
- Interviewed four people from a Discord community (November 30). Quotes are in `evidence.md`, word for word. Used interviews instead of a survey.
- Found and quoted public posts from crafting forums about unfinished projects and buying too much.
- Checked both research studies against the published papers (Kaimal et al. 2016; Conner et al. 2018) and added links.
- Added "What it costs them" (AFCI craft industry data, Gallup workplace stress, Eschleman et al. 2014 on creative activity and recovery from work).
- Wrote the existing-tools comparison (to-do apps, Pinterest, Ravelry, craft inventory apps, daily prompt challenges, Osta).
- Set the price: **$4.99, one time**, free with `.edu`.
- Wrote my personal story and connected the project to my career field, human resources and project management (`solution.md`).
- Explained the price: less than buying one supply twice, one price with no ads or subscription, and low enough to try on a whim.
- Added a first-year cost and revenue table for 1,000 users (200 free students): about $436 in costs, about $2,957 profit, break-even at 103 paying users (`solution.md`).
- Wrote a one-page summary, `business-case.md`, with measurable targets for the first year and an honest section on what isn't proven yet.
- Marked which features are in the prototype and which are planned (`solution.md`), and added optional follow-up questions for my interviewees (`evidence.md`).

**4. Website**
- Embedded the video ad on the landing page, with its own nav link.
- Changed the "iPhone" and "Android" buttons to "Open the app" and "Free with .edu," since the app runs in the browser.
- Added "Coming soon" tags to the planned features (cheaper swaps, tutorial links), and synced `web-page.md` with the page.
- Switched the page's opening example and the projects phone mockup from a dresser to my thrift-store chair.

**5. Web app**
- Personalized the starter library with my own tasks and added Writing as a craft.
- Replaced the sample project with my thrift-store chair ("Refinish the thrift-store chair"), so the app, the ad, and the website all show the same project.

**6. Voiceover**
- Recorded my seven voiceover lines and re-rendered the ad in my own voice. It now runs 37 seconds, and I kept that length rather than rushing the lines.
- My phone recordings came in much quieter than the computer voice, so the render now raises each of my lines to match it.

**7. Submission zip**
- Zipped the `module4-app` folder to `module4-app.zip` on my Desktop (49 files, 21.1 MB). It includes my seven voice line files but not the raw recording.

### Pushed to GitHub today
1. Module 4 web app, video ad, business case, and new color scheme
2. A link fix so marraltman.github.io/module4-app opens the landing page
3. The ad with my voiceover, and the website updated to say 37 seconds
4. Removed my raw voiceover recording from the site (it stays on my computer, and a `.gitignore` keeps it from being published again)

### Still to do
- [x] Publish the updated site to GitHub Pages so the link in the ad works.
- [x] Publish the video with my voice.
- [x] Zip the `module4-app` folder.
- [ ] Turn in `module4-app.zip` by Friday, December 11.
