# Business Case: Artistic Intelligence (AI)

**Artistic Intelligence**, or **AI** for short (not that kind of AI), is a planner for craft and DIY projects that also gives you a small creative task every day. This page is the whole case on one page. Each section links to the file with the details and sources.

## 1. The problem

People who like to make things have two problems. Their big projects stall halfway because nothing keeps track of supplies, cost, and time. And between big projects, they stop making anything at all, because starting from a blank page is hard and life is busy.

> People who enjoy crafting and DIY can't keep their big projects organized or keep a regular creative habit going, so projects stall, money and materials get wasted, and they make less than they want to.

Details: [`problem.md`](problem.md)

## 2. Who it's for

Students and busy hobbyists who want to keep making things in small pieces of time. Students come first: the app is free with a `.edu` email, which makes them the easiest group to reach.

## 3. Evidence that the problem is real

- **Making art is good for people.** 45 minutes of art making lowered stress hormones in a study of 39 adults, no matter their experience (Kaimal et al., 2016). In a 13-day study of 658 young adults, people felt better the day after they were more creative than usual (Conner et al., 2018).
- **Projects stall and habits fade.** I interviewed four people from a creative online community on November 30, 2026. One said "Almost everything I have is a draft." Another said she used to sketch constantly and "Its been a while."
- **It isn't just my friends.** Crafters on public forums describe the same thing: "Probably over 100" unfinished projects, projects set aside "because other projects take priority," and supplies bought and never used ("I bought TOO MUCH").
- **What it costs people.** 63% of U.S. households do at least one creative activity a year, in a roughly $43 billion industry (AFCI, 2016). Half of U.S. workers felt a lot of stress yesterday (Gallup), and creative activity outside work is linked to better recovery from work and better job performance (Eschleman et al., 2014).

Details, quotes, and sources: [`evidence.md`](evidence.md)

## 4. The solution

Two halves in one app:

- **My Projects:** a supply shelf (have vs. need to buy), costs, step-by-step time estimates with drying time, priority ranking, and a deadline check.
- **Daily Spark:** one small creative task a day at three levels, **Sketch** (5 minutes), **Study** (30 minutes), and **Masterpiece** (a weekend). After 30 days in a row it asks, never forces, whether you want harder tasks.
- **Import:** paste or share a craft post from social media, and it pulls out the supplies and steps.
- **Not social media:** no feed, algorithm, likes, ads, or promoted posts.

A working prototype is in [`app/`](app/index.html). Features that are planned but not built yet are marked in [`solution.md`](solution.md).

## 5. Competition and the gap

To-do apps, Pinterest, Ravelry, craft inventory apps, and daily prompt challenges each do one piece. None combine your own project planning, daily prompts at your level in any craft, and importing craft posts, in one place, for one small price.

Details: [`evidence.md`](evidence.md), section 4

## 6. Price

**$4.99, one time. Free with a `.edu` email.** A backup email keeps a student's account and free access after graduation.

Why $4.99: it costs less than buying one supply twice, it's one price with no ads or subscription, and it's low enough to try on a whim.

## 7. Costs and revenue (first year, 1,000 users)

| | |
| --- | --- |
| Users | 1,000 (200 free students, 800 paying) |
| Net revenue after app store fees | $3,393 |
| Running costs (developer accounts, hosting, AI for imports) | $436 |
| **First-year profit** | **about $2,957** |
| **Break-even** | **103 paying users** |
| Cost to serve one user for a year | about $0.31 |

The risk is year two: one-time buyers don't pay again, so the app needs about 97 new paying users a year to cover its costs.

Details and sources: [`solution.md`](solution.md), "Costs and revenue"

## 8. How I'll know it's working

Targets for the first year:

| Goal | Target | How it's measured |
| --- | --- | --- |
| People keep using it | **40%** of new users still log a task in their 4th week | Streak data in the app |
| A real creative habit | Active users make something on **3 or more days a week** | Streak calendar |
| Projects get finished | **50%** of projects started in the app are marked finished | Project progress |
| Less duplicate buying | **Half** of users say the supply shelf stopped them from buying something they already had | A short check-in after 60 days |
| The business holds up | **103** paying users to break even, **800** to hit the first-year plan | App store sales |

## 9. What's not proven yet, and how I'd test it

- **That an app changes behavior.** The research shows that making things helps people. It doesn't show that a daily prompt gets people to make more. One of my interviewees said a Duolingo-style reminder would annoy her, so this is a real risk, not a formality.
- **That crafters, not just writers, feel this.** My four interviewees are writers and artists. The forum quotes come from crafters, but I haven't interviewed one.
- **How I'd test both:** give the prototype to 10 crafters for 30 days and measure the goals in section 8. Ask the ones who stop using it why. If reminders feel like nagging, make them optional and keep the streak as a record only.

## 10. Why I'm building it

I'm going into human resources and project management. Both jobs come down to keeping a project on track and taking care of the people doing the work. The planner is the project-management half. The daily tasks are the people half: a small habit that helps someone recover from work instead of burning out.

Details: [`solution.md`](solution.md), "How this connects to my career"
