# All Work Dashboard - Frontend Assignment

## 1. Project Overview

This project is a redesigned "All Work" dashboard for tracking production work across several clients. The original work list has been reorganized so a person opening the screen at 10 AM can immediately see:

- overdue and blocked work,
- work due today,
- work waiting for client feedback,
- the client with the highest level of risk or activity.

The interface combines summary cards, client load, triage groups, filters, and multiple work views. Important work is prioritized within 5 seconds instead of requiring the user to scan a long undifferentiated list.

## 2. Three Key Questions

1. **What work is overdue or blocked and needs immediate attention?**
   - The header shows overdue and blocked totals.
   - Summary cards provide direct filters for overdue and blocked work.
   - Triage view moves blocked and overdue items to the top.

2. **What should I complete today?**
   - The "Due today" summary card highlights today's work.
   - The Due today triage group and the Today filter make it easy to isolate scheduled tasks.

3. **Where is work waiting on a client or client action?**
   - The Client review summary card highlights items awaiting feedback.
   - The Waiting on client triage group separates client-dependent work from active work.
   - Client load bars show late, blocked, active, and completed work for each client.

## 3. Design Decisions

### What I Removed

- Removed an unstructured, all-purpose list as the primary scan view and replaced it with a triage-first layout.
- Removed the need to open individual records to find due state, status, priority, and owners.
- Reduced repeated navigation by using summary cards and chips to provide quick, working filters.
- Avoided separate pages for low-level views; Triage, Table, Client, and Owner views are available within the dashboard.

### What I Grouped

- Grouped work into **Blocked, Overdue, Due today, Waiting on client, Coming up, and Done** in Triage view.
- Grouped records by client and owner through dedicated view modes.
- Grouped status counts into the dashboard header and summary cards.
- Combined related client metrics into the Client load section, where late and blocked work can be compared with active and completed work.

### What I Moved

- Moved overdue, blocked, due-today, and client-review counts into the top summary area.
- Moved urgent work signals to the beginning of the Triage view rather than leaving them in the full dataset order.
- Moved search and filters above the work list for quick narrowing.
- Moved work status and priority into visible table columns and used distinct colors for overdue, blocked, today, and completed states.
- Moved client focus and filtering into clickable Client load cards.
- Kept bulk completion available directly when work items are selected.

### Why

These decisions separate urgent, actionable work from routine upcoming work. A 10 AM review can now answer which work is at risk, what must be delivered today, and where a client response is blocking progress without opening every job.

## 4. Features Implemented

- Responsive layout for desktop and mobile.
- Light and dark theme support.
- Sidebar navigation for All work, Shoots, Post, Deliveries, and individual clients.
- Search by job ID, title, client, brand, or owner.
- Quick chips for All, Action needed, Overdue, Blocked, Today, Client review, Urgent, and Done.
- Filters for client, owner, priority, type, and status.
- Triage, Table, Client, and Owner views.
- Overdue, blocked, due-today, waiting, upcoming, and completed grouping.
- Client load section with late, blocked, active, and done totals.
- Inline status updates for individual work items.
- Multi-select and bulk "Mark complete" action.
- Expandable/collapsible triage groups.
- Normal, Empty, and 5x load controls.
- Empty state for searches or filters that return no matching items.
- Horizontal table scrolling and responsive grid layouts on smaller screens.

## 5. Supported UI States

### Normal State

Displays the original 50-item work dataset.

### Empty State

The Empty control sets the dashboard dataset to zero items and shows the "No work found" state.

### Overloaded State

The 5x Load control expands the original dataset to 250 items. The dashboard retains grouped sections, filters, summaries, selection behavior, and horizontal table scrolling with the larger dataset.

## 6. Tech Stack

- React 19
- Create React App / React Scripts
- JavaScript (ES6+)
- HTML
- CSS
- JSON-based local datasets
- Git and GitHub
- Vercel-compatible deployment setup

## 7. How to Run Locally

```bash
git clone https://github.com/AnkushShekhawat2000/work-screeen-assisment.git
cd work-screeen-assisment
npm install
npm start
```

The development server runs at `http://localhost:3000`.

To create a production build:

```bash
npm run build
```

## 8. Live Demo and Repository

- **Live Demo:** [https://tourmaline-wisp-c31c7f.netlify.app/](https://tourmaline-wisp-c31c7f.netlify.app/)
- **GitHub Repository:** [https://github.com/AnkushShekhawat2000/work-screeen-assisment](https://github.com/AnkushShekhawat2000/work-screeen-assisment)

## 9. AI Tools Usage

I used an AI coding assistant in VS Code to help with README wording and to compare the documentation with the implemented dashboard behavior.

All design decisions, UI implementation, feature behavior, and final README content were reviewed and verified against the project source by me.
