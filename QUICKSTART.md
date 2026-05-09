# Quick Start Guide 🚀

## Installation & Running

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The app will automatically open in your browser at `http://localhost:3000`

## Project Structure

```
Job tracking application/
├── src/
│   ├── components/
│   │   ├── campus/
│   │   │   ├── CampusTableView.jsx
│   │   │   ├── CampusKanbanView.jsx
│   │   │   └── CampusApplicationModal.jsx
│   │   ├── offcampus/
│   │   │   ├── OffCampusTableView.jsx
│   │   │   ├── OffCampusKanbanView.jsx
│   │   │   └── OffCampusApplicationModal.jsx
│   │   ├── tabs/
│   │   │   ├── CampusTab.jsx
│   │   │   ├── OffCampusTab.jsx
│   │   │   └── ResourcesTab.jsx
│   │   ├── Dashboard.jsx
│   │   ├── NotificationCenter.jsx
│   │   ├── SummaryCard.jsx
│   │   ├── UpcomingDeadlines.jsx
│   │   └── RecentActivity.jsx
│   ├── utils/
│   │   ├── storage.js (localStorage management)
│   │   ├── notifications.js (notification system)
│   │   └── analytics.js (data analysis & export)
│   ├── styles/
│   │   └── globals.css (Tailwind + custom styles)
│   ├── App.jsx (Main app component)
│   └── main.jsx (Entry point)
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── README.md
└── .gitignore
```

## Features at a Glance

### 📊 Dashboard
- Summary cards with key metrics
- Upcoming deadlines section
- Recent activity feed
- Overdue alerts

### 🏢 Campus Placements
- Track on-campus drives
- Round-wise progress (OA, Technical, HR, Final)
- Status pipeline tracking
- Resume version management

### 🌐 Off-Campus Applications
- Application portal tracking
- Referral management
- Deadline reminders
- JD links and notes

### 📚 Resources Vault
- Referral message templates
- Resume versions
- Cover letter templates
- Prep notes (DSA, HR, etc.)
- Sticky notes

### 🔔 Notifications
- In-app notification center
- Browser push notifications
- Deadline alerts (3 days, 1 day, today)
- Snooze and dismiss options

## Key Actions

### Add an Application
1. Click the blue "+" button (bottom right)
2. Choose Campus or Off-Campus
3. Fill in the details
4. Click Save

### View Data
- **Table**: Best for desktop
- **Kanban**: Best for visual organization

### Manage Resources
1. Go to "📚 Resources" tab
2. Select the resource type
3. Add new content with the "Add New" button
4. Copy templates with one click

### Backup Data
1. Click the download icon in header → "Export JSON"
2. Save the file safely
3. To restore: Click upload icon → Select the JSON file

## Browser Notifications

To enable browser notifications:
1. Grant permission when prompted
2. Or enable in browser settings
3. You'll get alerts for upcoming deadlines

## Tips

✅ **Do This:**
- Regularly update application status
- Add detailed notes per round
- Use templates to save time
- Backup your data weekly
- Check dashboard for upcoming deadlines

❌ **Avoid:**
- Don't clear browser data without backing up
- Don't ignore deadline alerts
- Don't forget to update referral status

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Tab | Navigate form fields |
| Enter | Submit forms |
| Esc | Close modals |

## Colors Guide

- 🟢 **Green**: Offer/Success
- 🔴 **Red**: Rejected/Overdue
- 🟡 **Yellow**: In Progress
- ⚫ **Grey**: Applied/Initial

## Performance Tips

- The app works offline with localStorage
- No internet needed for viewing data
- Instant loading from local storage
- Smooth performance even on slow devices

## Troubleshooting

**Problem**: Data not saving?
- Solution: Enable localStorage in browser settings

**Problem**: Notifications not showing?
- Solution: Grant browser permission when asked

**Problem**: Dark mode not working?
- Solution: Refresh page after toggling

## Building for Production

```bash
npm run build
```

Output will be in `dist/` folder

---

**Ready to manage your placements? Let's go! 🚀**
