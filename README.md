# Hub: five apps, one home

One app that holds Projects, Clients, Finance, Hiring and Sales, with a small shared design system so every part feels like the same product.

- **Live:** [Live Demo](https://shivam-pro.github.io/Frontend-assignment-part2/)
- **Repo:** [GitHub](https://github.com/Shivam-pro/Frontend-assignment-part2)

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL that the terminal prints. To build for production: `npm run build`.

**Stack:** React, React Router, Tailwind CSS v4, lucide-react icons. All data is sample data in `src/assets/assets.js`; there is no backend.

## What the two screens answer

The brief asked for two things to be obvious everywhere, so they shape the whole app:

1. **What is waiting on the client, and what is waiting on us.**
   Amber always means *waiting on client*. Indigo always means *waiting on us*. Red means overdue. These colours and labels are defined once (`STATUSES` in `Ui.jsx`) and reused on every screen.
2. **The last thing the client said, without scrolling.**
   On the client page it is the first block under the header, in large type.

### Home

"What needs my attention today", across all five apps.

- Four summary cards: Overdue, Waiting on clients, Waiting on us, Stalled. Click a card to filter the list.
- Tabs filter by app. The tabs shown depend on the role (see below).
- Each row shows the app, the item, the reason (for example "Overdue by 3 days"), the client, a status tag and an action button.
- Items are sorted by priority: overdue, then stalled, then waiting on client, then waiting on us.

### Before the client call

One client page for when a call is 10 minutes away. Open it from any client name on the Clients screen.

- Header with the contact and a **Join call** button.
- **Last thing the client said**, with the sender and channel, directly under the header.
- Two columns: **Waiting on client** and **Waiting on us**, pulling tasks, invoices, candidates and deals for that client.
- A short summary from each app: Projects, Finance, Sales, Hiring.

## How I used AI tools

I used Claude to review my code, find bugs, write functions and components and write sample data, and to help draft the client call page and make the Clients screen responsive and also help me to design the layout.