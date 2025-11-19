# 🚀 Quick Start Guide

## Getting Started

### 1. Install Dependencies (if not already done)
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

The app will open automatically at **http://localhost:5173**

### 3. What to Expect

When the app loads, you'll see:

1. **Loading Spinner** - While fetching beach data from IDEMA API
2. **Interactive Map** - Centered on Natal, RN showing:
   - 🏖️ Beach markers (green/red/yellow based on water quality)
   - 📍 Red totem marker (IDEMA monitoring point)
   - ⭕ Distance circles (5km, 10km, 15km zones)
   - 📏 Route lines connecting totem to each beach

3. **Click on any beach marker** to:
   - See a popup with basic info
   - Click again to open detailed side panel
   - View complete analysis data
   - Check historical records

## 🐛 Troubleshooting

### CORS Errors
If you see CORS errors in the console, the app will automatically try multiple proxy servers:
1. corsproxy.io
2. allorigins.win
3. codetabs.com
4. thingproxy.freeboard.io

Check the console to see which proxy succeeded.

### No Beaches Showing
- Check if the API is accessible: https://app.idema.rn.gov.br/balneabilidade/2025-10-19/2025-11-19
- Make sure you're using port 5173 (not 3000)
- Clear browser cache and refresh

### Map Not Loading
- Check browser console for errors
- Ensure Leaflet CSS is loading properly
- Try disabling browser extensions (especially ad blockers)

## 📱 Features

### Kiosk Mode (Auto-enabled)
- **Auto-refresh**: Every 2 hours
- **Inactivity reset**: Returns to map view after 5 minutes of no interaction
- Perfect for public displays/totems

### Caching
- Beach data is cached for 1 hour in localStorage
- App loads instantly from cache while fetching fresh data in background

### Responsive Design
- ✅ Desktop - Full featured experience
- ✅ Tablet - Optimized layout
- ✅ Mobile - Touch-friendly interface

## 🔧 Configuration

Edit `src/types/constants.ts` to customize:

```typescript
// Totem location
export const TOTEM_LAT = -5.63518;
export const TOTEM_LON = -35.4202;

// Municipalities to monitor
export const ALLOWED_MUNICIPALITIES = [
  'Natal',
  'Parnamirim',
  'Extremoz',
  'Ceará-Mirim'
];

// Cache duration (default: 1 hour)
export const CACHE_VALIDITY_MS = 60 * 60 * 1000;

// Auto-refresh interval (default: 2 hours)
export const AUTO_REFRESH_INTERVAL_MS = 2 * 60 * 60 * 1000;

// Inactivity timeout (default: 5 minutes)
export const INACTIVITY_TIMEOUT_MS = 5 * 60 * 1000;
```

## 📦 Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

The build outputs to the `dist/` folder.

## 🌐 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### GitHub Pages
1. Update `vite.config.ts` to set base path
2. Run `npm run build`
3. Deploy `dist/` folder to gh-pages branch

## 🎨 Customization

### Colors
Edit `src/styles/theme.ts` to change colors:
- Primary blue
- Success green
- Danger red
- Warning yellow

### Map Style
Change OpenStreetMap tiles in `src/components/map/MapView.tsx`:
```typescript
<TileLayer
  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  // Try other tile providers like Mapbox, CartoDB, etc.
/>
```

## 📞 Support

For issues or questions:
1. Check browser console for errors
2. Review this guide
3. Check main README.md for detailed documentation
4. Ensure API is accessible

---

**Happy monitoring! 🏖️**
