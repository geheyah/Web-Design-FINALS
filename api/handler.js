const mongoose = require('mongoose');
const { handleApi } = require('../server/routes');

// Vercel runs this file for every api call instead of the always on server in index.js
// The connection is kept on global so warm calls reuse it instead of reconnecting each time
const cached = global.bentaraDb || (global.bentaraDb = { promise: null });

function connect() {
  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGODB_URI).catch(err => {
      cached.promise = null;
      throw err;
    });
  }
  return cached.promise;
}

// vercel json sends every api address here with the original path in the path setting
function originalUrl(req) {
  const url = new URL(req.url, 'http://localhost');
  const rest = url.searchParams.get('__path');
  if (rest !== null) {
    url.searchParams.delete('__path');
    url.pathname = `/api/${rest}`;
  }
  return url;
}

module.exports = async (req, res) => {
  try {
    await connect();
    await handleApi(req, originalUrl(req), res);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Something went wrong' }));
  }
};
