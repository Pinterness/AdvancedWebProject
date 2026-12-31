# AdvancedWebProject — Bookstore API (ES6+ & Node.js Lesson 1)

Homework project for studying **ES6+ JavaScript**, **Node.js Modules**, **Asynchronous I/O (`fs/promises`, `async/await`)**, and transitioning from raw **`node:http`** to **Express**.

## 📚 ES6+ Concepts Practiced

- **ES Modules (`"type": "module"`)**: `import` / `export` syntax across utilities, services, and servers
- **Modern Built-ins**: `Intl.NumberFormat` for VND currency formatting, `String.prototype.normalize('NFD')` for Vietnamese slug generation
- **Variables & Functions**: `const`, arrow functions, template literals, optional chaining (`?.`), nullish coalescing (`??`)
- **Destructuring**: `const { category } = req.query;`
- **Asynchronous JS**: `Promise`, `async` / `await`, `try` / `catch`, `Promise.all`, Blocking (`readFileSync`) vs Non-blocking (`fs/promises`)
- **Array Methods**: `.filter()` and `.find()` for querying JSON data
- **Clean Architecture**: Separating data access into `src/services/dataFileService.js` (ready to swap JSON for MongoDB/Mongoose later)

## 📁 Project Structure

```text
AdvancedWebProject/
├── data/
│   ├── categories.json             # 4 bookstore categories
│   └── books.json                  # 10 sample books
├── src/
│   ├── utils/
│   │   └── format.js               # formatVND & createSlug helpers
│   ├── services/
│   │   └── dataFileService.js      # Async JSON data service layer
│   ├── 01-hello-module.js          # Part 1: ES6 module & Intl demo
│   ├── 02-blocking-vs-nonblocking.js # Part 2: Sync vs Async I/O demo
│   ├── 03-test-service.js          # Part 2: Test dataFileService with Promise.all
│   ├── 04-http-server.js           # Part 3: Raw node:http server
│   └── server.js                   # Part 3: Express API server
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run step-by-step study demos
npm run step1   # ES6 module import/export, VND & slug formatting
npm run step2   # Blocking (readFileSync) vs Non-blocking (fs/promises)
npm run step3   # Test dataFileService layer with Promise.all
npm run http    # Raw node:http server on port 8080

# 3. Run the Express server
npm run dev     # Auto-restart on file changes (node --watch)
npm start       # Standard start
```

## 🔗 Express API Endpoints (`http://localhost:8080`)

| URL | Expected Result |
| --- | --- |
| `http://localhost:8080/` | Welcome message & list of endpoints |
| `http://localhost:8080/categories` | JSON list of 4 bookstore categories |
| `http://localhost:8080/books` | JSON list of all 10 books |
| `http://localhost:8080/books?category=van-hoc` | JSON books filtered by `van-hoc` category |
| `http://localhost:8080/books/b-01` | JSON detail for book `b-01` (`b-999` → `404`) |

## ✅ Git Checklist

- [x] `.gitignore` ignores `node_modules/`, `.env`, and `*.log`
- [x] Committed files include `package.json`, `package-lock.json`, `.env.example`, `data/`, `src/`, and `README.md`
