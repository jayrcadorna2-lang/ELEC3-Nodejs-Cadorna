const http = require("http");

const PORT = 8000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");

  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200);
    res.end(`
      <!DOCTYPE html>
      <html>
        <head><title>Home - N4 Server</title></head>
        <body>
          <h1>Welcome to My Home Page</h1>
          <p>Name: Jay-R Cadorna</p>
          <p>Section: IV-BSIT-A</p>
          <p>This page is served using the built-in Node.js http module.</p>
          <a href="/about">About</a> | <a href="/contact">Contact</a>
        </body>
      </html>
    `);
  } else if (req.url === "/about" && req.method === "GET") {
    res.writeHead(200);
    res.end(`
      <!DOCTYPE html>
      <html>
        <head><title>About - N4 Server</title></head>
        <body>
          <h1>About Me</h1>
          <p>Hello! Ako si Jay-R Cadorna,  BSIT student from section IV-BSIT-A.</p>
          <p>Nag Aaral ng Node.js at web development.</p>
          <a href="/">Home</a> | <a href="/contact">Contact</a>
        </body>
      </html>
    `);
  } else if (req.url === "/contact" && req.method === "GET") {
    res.writeHead(200);
    res.end(`
      <!DOCTYPE html>
      <html>
        <head><title>Contact - N4 Server</title></head>
        <body>
          <h1>Contact</h1>
          <p>Email: jayrcadorna@example.com</p>
          <a href="/">Home</a> | <a href="/about">About</a>
        </body>
      </html>
    `);
  } else {
    res.writeHead(404);
    res.end(`
      <!DOCTYPE html>
      <html>
        <head><title>404 - Not Found</title></head>
        <body><h1>404</h1><p>Page not found</p><a href="/">Return Home</a></body>
      </html>
    `);
  }
});

server.listen(PORT, () => {
  console.log(`N4 server is running at http://localhost:${PORT}`);
});
