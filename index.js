const http = require('http');
const fs = require('fs/promises');
const path = require('path');
const mongoose = require('mongoose');
const { handleApi } = require('./server/routes');

// A port given as port equals a number after the file name wins over the PORT setting
const portArg = process.argv.find(arg => arg.startsWith('--port='));
const PORT = Number(portArg?.slice(7)) || Number(process.env.PORT) || 3000;
// The React app is built into this folder by npm run build
const PUBLIC_DIR = path.join(__dirname, 'client', 'dist');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
};

// Files outside the build folder are never sent
async function serveFile(pathname, res) {
  const file = path.join(PUBLIC_DIR, pathname === '/' ? 'index.html' : decodeURIComponent(pathname));
  if (!file.startsWith(PUBLIC_DIR + path.sep)) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  try {
    const body = await fs.readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    // Page addresses like items and sellers get the React app which then picks the page itself
    if (path.extname(file)) {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found');
      return;
    }
    try {
      const page = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'));
      res.writeHead(200, { 'Content-Type': TYPES['.html'] }).end(page);
    } catch {
      res.writeHead(503, { 'Content-Type': 'text/plain' }).end('The React app is not built yet so run npm run build first');
    }
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      await handleApi(req, url, res);
    } else {
      await serveFile(url.pathname, res);
    }
  } catch (err) {
    console.error(err);
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Something went wrong' }));
  }
});

// The server answers right away and database requests wait until the connection is ready
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => {
      console.error(err.message);
      process.exit(1);
    });
} else {
  console.log('MONGODB_URI is not set; using sample data from server/data.js');
}
