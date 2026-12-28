const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8"
  });

  res.end(`
    <html>
      <head>
        <title>JARVIS</title>
      </head>
      <body style="background:#101820;color:#00ffcc;text-align:center;padding-top:100px;font-family:Arial">
        <h1>JARVIS</h1>
        <h2>I'm online and ready!</h2>
        <p>Your personal AI assistant is starting.</p>
      </body>
    </html>
  `);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("JARVIS is running on port " + PORT);
});
