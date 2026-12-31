import http from 'node:http';
import { getAllBooks } from './services/dataFileService.js';

const PORT = Number(process.env.PORT) || 8080;

// Pure Node HTTP server (no Express) — notice how we have to handle headers, JSON, and 404 by hand
const server = http.createServer(async (req, res) => {
  try {
    if (req.url === '/books' && req.method === 'GET') {
      const books = await getAllBooks();
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify(books));
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Không tìm thấy trang');
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ message: 'Lỗi máy chủ nội bộ', error: error.message }));
  }
});

server.listen(PORT, () => {
  console.log(`Raw node:http server running at http://localhost:${PORT}`);
  console.log(`Try: http://localhost:${PORT}/books`);
});
