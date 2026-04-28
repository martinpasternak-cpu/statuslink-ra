import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' })); // Allow large image payloads (base64)

// --- IN-MEMORY DATA STORE ---
// In a real production app, you'd use a database like MongoDB or Postgres.
// Since Render has an ephemeral file system, we'll just keep it in memory for now.
// If the server restarts, this state resets.
let appState = {
  status: 'home',
  isSlideshowActive: false,
  posters: [
    { id: 1, type: 'image', title: 'Pizza Night', url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400', date: 'Fri @ 7PM' },
    { id: 2, type: 'image', title: 'Study Session', url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400', date: 'Mon @ 6PM' }
  ]
};

// --- API ROUTES ---

// Get current state
app.get('/api/state', (req, res) => {
  res.json(appState);
});

// Update state
app.post('/api/state', (req, res) => {
  const updates = req.body;
  if (updates.status !== undefined) appState.status = updates.status;
  if (updates.isSlideshowActive !== undefined) appState.isSlideshowActive = updates.isSlideshowActive;
  if (updates.posters !== undefined) appState.posters = updates.posters;
  
  res.json({ success: true, state: appState });
});

// --- STATIC ASSET SERVING FOR RENDER ---
// This serves the compiled React app when pushed to Render
const distPath = join(__dirname, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  // Catch-all for React Router (Compatible with Express 5)
  app.use((req, res) => {
    res.sendFile(join(distPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send('API is running. Build the React app to serve the frontend.');
  });
}

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
