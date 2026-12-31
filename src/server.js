import express from 'express';
import {
  getAllCategories,
  getBooksByCategory,
  getBookById,
} from './services/dataFileService.js';

// process.env.PORT lets hosting services set their own port; otherwise we default to 8080
const app = express();
const PORT = Number(process.env.PORT) || 8080;

// Home route: res.json() automatically sets the JSON header and converts the object to text
app.get('/', (req, res) => {
  res.json({
    project: 'AdvancedWebProject - Bookstore API (Lesson 1)',
    message: 'Chào mừng đến với Bookstore ES6+ & Express API!',
    endpoints: [
      { method: 'GET', path: '/', description: 'Trang chào mừng & danh sách endpoint' },
      { method: 'GET', path: '/categories', description: 'Danh sách 4 danh mục sách' },
      { method: 'GET', path: '/books', description: 'Danh sách toàn bộ 10 cuốn sách' },
      { method: 'GET', path: '/books?category=van-hoc', description: 'Lọc sách theo slug danh mục' },
      { method: 'GET', path: '/books/b-01', description: 'Chi tiết 1 cuốn sách theo ID (b-999 -> 404)' },
    ],
  });
});

// "next(error)" forwards any error to our error-handling middleware at the bottom
app.get('/categories', async (req, res, next) => {
  try {
    const categories = await getAllCategories();
    res.json({ count: categories.length, data: categories });
  } catch (error) {
    next(error);
  }
});

// { category } = req.query pulls the "?category=..." value out of the URL (destructuring)
app.get('/books', async (req, res, next) => {
  try {
    const { category } = req.query;
    const books = await getBooksByCategory(category);
    res.json({ filter: category || 'all', count: books.length, data: books });
  } catch (error) {
    next(error);
  }
});

// ":id" is a dynamic placeholder in the URL (e.g. /books/b-01 -> req.params.id is "b-01")
app.get('/books/:id', async (req, res, next) => {
  try {
    const book = await getBookById(req.params.id);
    if (!book) {
      // Use "return" so the function stops here and doesn't try to send a second response
      return res.status(404).json({ message: 'Không tìm thấy sách' });
    }
    res.json({ data: book });
  } catch (error) {
    next(error);
  }
});

// Runs only if none of the routes above matched the requested URL
app.use((req, res) => {
  res.status(404).json({ message: `Không tìm thấy đường dẫn: ${req.originalUrl}` });
});

// Express recognizes a function with 4 parameters (err, req, res, next) as an error handler
app.use((err, req, res, _next) => {
  console.error('Server error:', err);
  res.status(500).json({ message: 'Lỗi máy chủ nội bộ' });
});

app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});
