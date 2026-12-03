# Solution: Artistic Intelligence (AI)

**Artistic Intelligence**, or **AI**, is a planner for craft and DIY projects that also gives you a small creative task every day. You put in your own projects and it helps you finish them. On days you don't have time for those, it gives you something small to make anyway.

It works like a **private notebook with a shared task library**. There's no feed, no algorithm deciding what you see, no promoted posts, and no paid or sponsored accounts.

**Prototype vs. full app:** the web app in `app/` is a working prototype. Features marked **(planned)** below are part of the full app but aren't built in the prototype yet. See the README for what the prototype simulates.

## Part 1: My Projects

Add any personal project: a painted dresser, a quilt, a costume, a birdhouse, a jacket upcycle.

| Problem (from `problem.md`) | Feature |
| --- | --- |
| No clear supply list | **Supply shelf.** Log the supplies you own once. When you add a project, AI splits its list into *have* and *need to buy*. |
| Time is a guess | **Step timeline.** Breaks the project into steps with low–high time ranges, including waiting time for paint, glue, stain, and dye. |
| Costs creep | **Budget view.** Totals the shopping list. **(Planned:** suggests cheaper swaps, like thrifted or leftover materials.**)** |
| Too many projects at once | **Priority ranking.** Rank your projects, set deadlines, and see if each one is on track, tight, or late. **(Planned:** builds a day-by-day schedule around your busy days.**)** |

## Part 2: Daily Spark

Every day, AI suggests a small creative task. You pick the level that fits your day:

| Level | Time | Example |
| --- | --- | --- |
| **Sketch** | ~5 minutes | Draw your coffee mug with your other hand. |
| **Study** | ~30 minutes | Make a bookmark from a page of an old magazine. |
| **Masterpiece** | A weekend or longer | Turn a thrifted frame into a mirror with a mosaic border. |

| Problem (from `problem.md`) | Feature |
| --- | --- |
| Blank-page freeze | **A prompt is always waiting.** No deciding what to make; just start. |
| All-or-nothing thinking | **Sketch-level tasks** take five minutes, so there's always time to make something. |
| Wrong difficulty | **Three levels every day,** plus a level-up check-in (below) when you're ready for more. |

Daily Spark also uses what you have: each task's supply list marks what's already on your shelf. **(Planned:** prompts built only from supplies you already own, so you don't need to buy anything to start.**)**

### Where the tasks come from

1. **The starter library.** A pre-written list of tasks that ships with the app, sorted by craft and level.
2. **Shared tasks.** Tasks other users have chosen to add to the shared library.
3. **Imported posts.** See a tutorial or craft on social media (TikTok, Instagram, Pinterest)? Share the post to AI. (In the prototype, you paste the post's caption; sharing straight from the phone is **planned**.) The app reads the post, pulls out the supply list and steps, and turns them into an organized task. This is modeled on the recipe app **Osta** (https://ostarecipes.com/welcome), which imports recipes from Instagram, TikTok, and websites and turns them into organized recipes. Artistic Intelligence does the same for crafts: supplies instead of ingredients, steps instead of instructions. This is the one place the app uses actual artificial intelligence: to read the post. You're still the one making the thing. (The prototype reads captions with simple rules instead of AI.)

When you add or import a task:
- **You choose private or shared.** Private tasks stay in your own notebook. Shared tasks go into the library for everyone.
- **The app suggests a level** (Sketch, Study, or Masterpiece) from the time and number of steps, and you can change it.

### Leveling up

The app never makes your tasks harder on its own. After about **30 days in a row** of doing at least one task a day (any level), it asks if you want to take it to the next level. You say yes or "not yet." If you say not yet, it asks again after another 30 days.

## How the two parts connect

- If you have a project in progress, Daily Spark can suggest a step from it as today's task ("Sand one drawer, 20 minutes").
- If a Masterpiece prompt grows into something you love, save it to My Projects with one tap.
- A streak calendar shows every day you made something, big or small.

## Your notebook stays private

- Your gallery, projects, and supply shelf are private.
- Other people only see tasks you choose to share, not your photos or progress.
- No following, likes, comments, feed, ads, or promoted posts.

## Price and accounts

- **One-time purchase: $4.99.** Pay once, no subscription.
- **Why $4.99:**
  - **Less than the problem costs.** One duplicate purchase, like a second glue gun or a skein of yarn you already had, costs more than the app. If the supply shelf stops that from happening once, the app has paid for itself.
  - **One price, no surprises.** Most of the tools people use now are free, but free usually means ads or a subscription for the good features (Osta has both a free version and a paid subscription). People who are tired of ads and algorithms can pay once and be done.
  - **Low enough to try on a whim.** $4.99 is in the range of an impulse buy, so the price isn't what stops someone from trying it.
  - **It covers the costs.** See "Costs and revenue" below: each paying user covers about 13 years of what it costs to serve one user.
- **Free for students and educators** with a valid `.edu` email.
- **Main and backup email.** When you sign up, the app asks for a main email and a backup email. If your `.edu` email stops working (for example, after you graduate), you sign in with your backup email and keep your account, your notebook, and your free access.
- An account made with a `.edu` email never has to pay later. You'd only pay if you start a brand-new account with a non-`.edu` email.

## Costs and revenue (first year, 1,000 users)

**Assumptions:** 1,000 users in the first year. 200 are students (free with `.edu`) and 800 pay $4.99 once. Each user imports about 5 posts a month. Prices are from each company's own pricing pages as of December 2026.

### Revenue

| | Amount |
| --- | --- |
| 800 paying users × $4.99 | $3,992.00 |
| App store fee (15%, Apple's and Google's rate for small developers) | −$598.80 |
| **Net revenue** | **$3,393.20** |

### Costs

| Cost | How it's figured | First year |
| --- | --- | --- |
| Apple Developer Program | $99 per year, required to sell on the App Store | $99 |
| Google Play developer account | $25, one time | $25 |
| Accounts, database, and photo storage (Supabase Pro) | $25 a month. Covers up to 100,000 monthly users and 100 GB of files. | $300 |
| AI that reads imported posts (Claude Haiku 5.5) | About $0.0002 per post (a typical caption in, a short supply and step list out: roughly 500 tokens in and 300 out). 1,000 users × 5 posts × 12 months = 60,000 posts. | $12 |
| Landing page | GitHub Pages | $0 |
| **Total** | | **$436** |

### Bottom line

| | |
| --- | --- |
| **First-year profit** | $3,393 − $436 = **about $2,957** |
| **Break-even** | $436 ÷ $4.24 (what I keep from each sale) = **103 paying users** |
| **Cost to serve one user for a year** | About **$0.31** (hosting and AI ÷ 1,000 users) |
| **Cost of the 200 free students** | About **$62 a year** |

### What this means

- **It works at small scale.** 103 paying users covers the first year. 800 makes a profit.
- **The risk is year two.** A one-time price means old users don't pay again, but they still cost about $0.31 a year each. Year two costs about $411 ($99 + $300 + AI), so the app needs about **97 new paying users a year** to keep covering its costs. Students who graduate and tell friends, and non-student crafters who hear about it, are where those come from.
- **Free students are cheap to carry.** 200 students cost about $62 a year, and every one of them is a future recommendation.
- **Not included:** my own time building the app, marketing, taxes, and a business license. This is the cost of running the app, not starting a company.

**Sources:** Apple App Store Small Business Program (15% commission): https://developer.apple.com/app-store/small-business-program/ · Supabase pricing: https://supabase.com/pricing · Claude API pricing ($0.10 per million input tokens, $0.50 per million output tokens for Claude Haiku 5.5): https://www.anthropic.com/pricing

## How it works

1. **Set up:** make an account with a main and backup email, pick the crafts you like, and log what's in your supply bin.
2. **Add a project:** describe it, or import a social media post. **(Planned:** paste a tutorial link or upload a pattern.**)**
3. **Get a plan:** shopping list with costs, step-by-step schedule, deadline check.
4. **Open the app each day:** pick Sketch, Study, or Masterpiece, or work on a project step.
5. **Log it:** take a photo, mark it done, and watch your private gallery and streak grow.

## Who it's for first

Students and busy hobbyists who want to keep making things in small pieces of time. Free `.edu` access makes students the easiest group to start with.

## What success looks like

- More personal projects finished.
- Fewer duplicate supply purchases.
- More days with some kind of creative activity.

The measurable targets for each are in [`business-case.md`](business-case.md), section 8.

## Limits and next steps

- Time estimates start as general ranges. **(Planned:** they get better as users log real times.**)**
- The starter library needs to be written and sorted by craft and level before launch.
- Post import depends on what each social platform allows apps to read, and won't work on every post. Osta's App Store reviews mention TikTok imports being less reliable than Instagram, so the app should always let users fix an import by hand.
- Shared tasks need a way to report broken or unsafe tasks.
- Next step: a clickable prototype of the Daily Spark screen, post import, and the "add project → plan" flow to test with the people interviewed in `evidence.md`.

## How this connects to my career

I'm going into human resources and project management. Both jobs come down to two things: keeping a project on track, and taking care of the people doing the work. Artistic Intelligence does both on a small scale. The project planner is project management: a scope, a budget, a list of what you have and what you need, a timeline with honest estimates, and a deadline check. The daily tasks are the people side: a small, steady habit that helps someone recover from work instead of burning out.

That's the work-life balance piece. Half of U.S. workers say they felt a lot of stress yesterday (Gallup), and research on employees found that creative activity outside work is linked to better recovery and better performance at work (Eschleman et al., 2014; both in `evidence.md`). As someone who wants to work in HR, I can't make anyone's job less demanding by myself. But I can make it easier for people to have a life outside of it that fills them back up.
