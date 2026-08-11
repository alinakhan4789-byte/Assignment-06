// server.mjs
import http from 'http'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url';
import { createServer } from 'node:http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = createServer((req, res) => {
  if (req.url === "/style.css") {

    fs.readFile("./public/style.css", (err, data) => {
        res.writeHead(200, {
            "Content-Type": "text/css"
        });

        res.end(data);

    });

    return;
}
  if (req.url === "/" || req.url === "/home"){
    fs.readFile(path.join(__dirname, './routes/home.html'), (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return
  }
  if (req.url === '/about') {
    fs.readFile(path.join(__dirname, './routes/about.html'), (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return
  }
  if (req.url === '/contact') {
    fs.readFile(path.join(__dirname, './routes/contact.html'), (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return
  }
   if (req.url === '/menu') {
    fs.readFile(path.join(__dirname, './routes/menu.html'), (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return
  }
  else{
      fs.readFile(path.join(__dirname, './routes/404.html'), (err, data) => {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return
  }
});

// starts a simple http server locally on port 3000
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});

// run with `node server.mjs`