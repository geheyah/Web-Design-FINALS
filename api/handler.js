const { handleStaticApi } = require('../server/static-routes');

// Vercel's read-only API serves the checked-in sample data without a MongoDB connection.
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
    await handleStaticApi(req, originalUrl(req), res);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Something went wrong' }));
  }
};
