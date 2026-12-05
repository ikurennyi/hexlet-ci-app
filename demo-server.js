const http = require("http");

http
  .createServer((req, res) => {
    res.end("ready")
  })
  .listen(3000, "127.0.0.1")
