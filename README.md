# Environmental Monitoring Dashboard
React + Vite + Firebase Real-time Dashboard

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Firebase
Copy `.env.example` to `.env` and add your Firebase credentials:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://your_project.firebasedatabase.app
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 3. Start Development Server
```bash
npm run dev
```

Open browser: http://localhost:5173

### 4. Build for Production
```bash
npm run build
```

Output will be in `dist/` folder.

## 📁 Project Structure

```
website/
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── StatusIndicator.jsx
│   │   ├── SensorCard.jsx
│   │   ├── ChartPanel.jsx
│   │   ├── AlertIndicator.jsx
│   │   ├── DateFilter.jsx
│   │   └── DebugPanel.jsx
│   ├── hooks/           # Custom React hooks
│   │   └── useRealtimeData.js
│   ├── utils/           # Utility functions
│   │   ├── formatting.js
│   │   └── validation.js
│   ├── config/          # Configuration
│   │   └── thresholds.js
│   ├── firebase/        # Firebase setup
│   │   └── firebaseConfig.js
│   ├── App.jsx          # Main app component
│   ├── App.css          # App styles
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── .env                 # Environment variables (create this)
```

## 🎨 Features

- ✅ Real-time sensor data updates
- ✅ 4 sensor cards (Temperature, Humidity, Gas, Sound)
- ✅ Color-coded alerts (safe/warning/danger)
- ✅ Historical data charts
- ✅ Date filtering for historical data
- ✅ Device online/offline status
- ✅ Responsive design
- ✅ Debug panel for troubleshooting

## ⚙️ Configuration

### Sensor Thresholds
Edit `src/config/thresholds.js`:
```javascript
export const THRESHOLDS = {
  temperature: { safe: 25, warning: 30 },
  humidity: { safe: 60, warning: 75 },
  gas: { safe: 1000, warning: 1800 },
  sound: { safe: 60, warning: 75 }
};
```

### Firebase Path
Default device path: `env/device1`

To change, edit `src/App.jsx`:
```javascript
const { currentData, history, ... } = useRealtimeData('env/device1');
```

## 🐛 Troubleshooting

### "Loading sensor data..." forever
- Check `.env` file exists with correct Firebase config
- Verify Firebase Realtime Database is enabled
- Check database rules allow read access
- Ensure ESP32 is sending data

### Device shows offline
- Check ESP32 is connected and sending data
- Verify timestamp format (milliseconds)
- Check browser console for errors

### Charts not showing
- Verify historical data exists in Firebase
- Check date filter settings
- Open browser console (F12) for errors

## 📦 Dependencies

- **react**: UI library
- **react-dom**: React DOM rendering
- **firebase**: Firebase SDK
- **recharts**: Chart library
- **vite**: Build tool

## 🔧 Development

### Run development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## 🚀 Deployment

### Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

### Deploy to other platforms
Build the project and upload the `dist/` folder to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## 📝 License

Open source - Educational purposes

---

**Last Updated:** March 8, 2025
