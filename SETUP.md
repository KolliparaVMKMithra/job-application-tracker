# Setup Instructions (Windows)

## Prerequisites
- Node.js 16+ (Download from https://nodejs.org)
- npm (comes with Node.js)
- A modern web browser (Chrome, Edge, Firefox, Safari)

## Step-by-Step Setup

### 1. Verify Node.js Installation
Open PowerShell and run:
```powershell
node --version
npm --version
```

Both should show version numbers.

### 2. Navigate to Project Directory
```powershell
cd "C:\Users\DELL\Documents\Personals\Job tracking application"
```

### 3. Install Dependencies
```powershell
npm install
```

This will download and install all required packages (~500MB). Wait for it to complete.

### 4. Start Development Server
```powershell
npm run dev
```

You should see:
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

### 5. Open in Browser
The app will automatically open at `http://localhost:3000/`

If not, manually open: http://localhost:3000

## First Time Setup

When you first open the app:

1. **Grant Notifications Permission** (optional but recommended)
   - Browser will ask to enable notifications
   - Click "Allow" for deadline reminders

2. **Explore Dashboard**
   - You'll see empty state with 0 applications
   - This is normal - start adding data!

3. **Add Your First Application**
   - Click the blue "+" button (bottom right)
   - Fill in company details
   - Click "Save"

## Common Tasks

### Stop Development Server
Press `Ctrl+C` in PowerShell

### Restart Development Server
```powershell
npm run dev
```

### Build for Production
```powershell
npm run build
```
Creates optimized build in `dist/` folder

### Clear Package Cache (if issues occur)
```powershell
npm cache clean --force
rm -r node_modules package-lock.json
npm install
```

## File Locations

- **Main App**: `src/App.jsx`
- **Components**: `src/components/`
- **Utilities**: `src/utils/`
- **Styles**: `src/styles/globals.css`
- **Config**: `tailwind.config.js`, `vite.config.js`

## Troubleshooting

### "npm: The term 'npm' is not recognized"
- Solution: Restart PowerShell or reinstall Node.js
- Make sure to restart PowerShell after Node.js installation

### "Port 3000 already in use"
- Solution: Change port in `vite.config.js` or kill the process:
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### "Module not found" errors
- Solution: Delete node_modules and reinstall:
```powershell
rm -r node_modules
npm install
```

### App doesn't open in browser
- Manually go to: http://localhost:3000
- Check browser console (F12) for errors

### Data not saving
- Check if localStorage is enabled
- Not in private/incognito mode
- Check browser developer tools (F12 → Application → Local Storage)

## Performance Tips

1. Use Chrome/Edge for best performance
2. Close unnecessary tabs/programs
3. Clear browser cache if experiencing slowness
4. Use Table view on mobile for better performance

## Backing Up Your Data

**Export Data (Weekly recommended):**
1. Click download icon in header
2. Choose "Export JSON"
3. Save the file to OneDrive/Google Drive

**Restore Data:**
1. Click upload icon in header
2. Select the JSON file
3. Data restored automatically

## Development Commands

```powershell
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Browser DevTools

Open with `F12` to:
- Check console for errors
- View localStorage data (Storage tab)
- Debug styles and layout
- Check network requests

## Support

If you encounter issues:
1. Check browser console (F12)
2. Verify Node.js is installed: `node --version`
3. Try clearing cache and reinstalling dependencies
4. Restart PowerShell and browser

## Next Steps

1. ✅ Install and run the app
2. 📝 Add campus placements
3. 🌐 Add off-campus applications
4. 📚 Create resource templates
5. 💾 Export and backup your data

---

**Happy placement season! 🚀**

For more info, see README.md and QUICKSTART.md
