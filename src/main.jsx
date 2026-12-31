import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import './styles.css';
import App from './App.jsx';
import { loadLanguage } from './lib/i18n.js';
import { loadLangs } from './lib/storage.js';

// Load the chosen languages first, so the app never flashes in English. If one fails, English shows.
const { def, sec, installed } = loadLangs();
await Promise.allSettled([def, sec].filter(Boolean).map(loadLanguage));
createRoot(document.getElementById('root')).render(<App />);
Promise.allSettled(installed.map(loadLanguage));

if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
