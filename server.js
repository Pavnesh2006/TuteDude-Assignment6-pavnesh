const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// Helper function to serve files
function serveFile(res, filePath, contentType, statusCode = 200) {
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('500 - Internal Server Error');
    } else {
      res.writeHead(statusCode, { 'Content-Type': contentType });
      res.end(content);
    }
  });
}

// Create server
const server = http.createServer((req, res) => {
  let url = req.url;

  switch (url) {
    case '/':
    case '/home':
      serveFile(res, path.join(__dirname, 'pages', 'home.html'), 'text/html');
      break;

    case '/about':
      serveFile(res, path.join(__dirname, 'pages', 'about.html'), 'text/html');
      break;

    case '/contact':
      serveFile(res, path.join(__dirname, 'pages', 'contact.html'), 'text/html');
      break;

    case '/style.css':
      serveFile(res, path.join(__dirname, 'public', 'style.css'), 'text/css');
      break;

    default:
      serveFile(res, path.join(__dirname, 'pages', '404.html'), 'text/html', 404);
      break;
  }
});

// Start server
server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
