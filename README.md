# Job Application Tracker 📋

A comprehensive web application for engineering students to manage both campus placements and off-campus job applications. Built with React and Tailwind CSS, offering a clean, fast, and mobile-friendly experience.

## Features ✨

### 1. Campus Placements Tab
- Track on-campus drives with company details, CTC/stipend, and dates
- Status pipeline: Applied → Shortlisted → OA → Interview → Offer/Rejected
- Round-wise progress tracking (OA, Technical, HR, Final)
- Notes per round with specific questions asked
- Resume version tracking
- Important dates with countdown timers

### 2. Off-Campus Applications Tab
- Track independent applications with company and JD links
- Full referral management:
  - Was referral requested? (Yes/No toggle)
  - Platform used (LinkedIn, Email, Cold DM, etc.)
  - Referral person's name and LinkedIn profile
  - Referral status tracking (Requested/Confirmed/No Response)
  - Date referral was sent
- Application deadlines with countdowns
- Portal links for quick access
- Notes and attachment tracking

### 3. Notes & Resources Vault
- **Referral Message Templates**: Create and copy ready-to-use templates
- **Resume Versions**: Manage different resume versions
- **Cover Letter Templates**: Store and reuse cover letters
- **Prep Notes**: DSA topics, HR questions, system design notes
- **Sticky Notes**: Quick freeform notes with visual distinction

### 4. Dashboard
- **Summary Cards**: Total Applied, Offers, Rejections, In Progress, Awaiting Response
- **Success Rate**: Calculated percentage of offers
- **Upcoming Deadlines**: Next 7 days highlighted, overdue in red
- **Recent Activity Feed**: Track recent application updates
- **Overdue Alerts**: Automatic warnings for missed deadlines

### 5. Notification System
- In-app notification bell with unread count
- Browser push notifications (with permission prompt)
- Notifications for:
  - Deadlines approaching (3 days, 1 day, day-of)
  - Rounds or interviews scheduled
  - Custom reminders
- Snooze notifications for 30 minutes
- Mark as read or delete

### 6. Additional Features
- **View Modes**: Toggle between table and Kanban board views
- **Search & Filter**: Search by company/role, filter by status and referral status
- **Color-coded Badges**: Green (offer), Red (rejected), Yellow (in progress), Grey (applied)
- **Export Options**:
  - CSV export for campus placement records
  - JSON export/import for complete data backup
- **Dark Mode**: Full dark mode support with persistent settings
- **Offline Support**: All data persists in localStorage (no backend required)
- **Mobile-friendly**: Fully responsive design for mobile and tablet

## Tech Stack 🛠️

- **Frontend**: React 18
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide React
- **Data Persistence**: Browser localStorage
- **Notifications**: Browser Notifications API
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started 🚀

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd "Job tracking application"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Usage Guide 📖

### Adding Applications

1. **Campus Placement**:
   - Click the "+" button or use the "Add" button in Campus tab
   - Fill in company name, role, CTC, and drive date
   - Track progress through rounds with notes
   - Update status as the process advances

2. **Off-Campus Application**:
   - Click the "+" button or use the "Add" button in Off-Campus tab
   - Add company details, JD link, and portal link
   - Optional: Add referral information if you have one
   - Set application deadline for tracking

### Managing Resources

1. **Referral Templates**:
   - Create templates with your favorite referral messages
   - One-click copy to paste into emails

2. **Prep Notes**:
   - Store DSA topics, HR Q&A, or system design notes
   - Tag and organize by topic

3. **Sticky Notes**:
   - Quick thoughts and reminders
   - Visually distinct for quick scanning

### Viewing Data

- **Table View**: Best for desktop, shows all details at a glance
- **Kanban View**: Best for mobile, organize by status visually
- **Dashboard**: Overview of progress and upcoming deadlines

### Data Management

- **Export**: Download your data as JSON (backup) or CSV (for coordinators)
- **Import**: Restore from a previously exported JSON file
- **Sync**: All changes sync to localStorage automatically

## Data Storage 💾

All data is stored in your browser's localStorage:
- No login required
- Works completely offline
- Data persists across sessions
- **Note**: Clearing browser data will delete all information

To backup your data:
1. Click the download icon in the header
2. Choose "Export JSON"
3. Keep the JSON file safe

To restore:
1. Click the upload icon in the header
2. Select your saved JSON file
3. Data will be imported and restored

## Browser Support 🌐

- Chrome/Edge (Recommended)
- Firefox
- Safari
- Opera
- Modern mobile browsers

## Keyboard Shortcuts ⌨️

- `Tab` - Navigate through form fields
- `Enter` - Submit forms
- `Escape` - Close modals

## Tips & Tricks 💡

1. **Use Resume Versions**: Create different versions targeting specific companies
2. **Document Everything**: Add detailed notes per round for future reference
3. **Set Reminders**: Use deadline feature to never miss an application
4. **Referral Templates**: Save time with pre-written referral messages
5. **Regular Backups**: Export your data weekly as a backup

## Performance ⚡

- Lightweight: ~150KB gzipped
- Instant loading from localStorage
- No external API calls
- Smooth animations and transitions
- Optimized for low bandwidth

## Troubleshooting 🔧

### Data Not Saving
- Check if localStorage is enabled in your browser
- Ensure you're not in private/incognito mode
- Try clearing cache and reloading

### Notifications Not Working
- Grant permission when browser asks
- Check if notifications are enabled in browser settings
- Notification requires HTTPS in production

### Dark Mode Not Applying
- Refresh the page
- Clear browser cache
- Check browser's theme setting

## Future Enhancements 🎯

- Google Calendar integration
- Email reminders
- Interview preparation timer
- Salary comparison tool
- Analytics dashboard
- Multi-device sync (requires backend)

## Contributing 🤝

This is a personal project. Feel free to fork and customize for your needs!

## License 📄

This project is open source and available under the MIT License.

## Support & Feedback 💬

If you have suggestions or improvements, feel free to reach out!

---

**Built with ❤️ for engineering students**

Good luck with your placements! 🚀
