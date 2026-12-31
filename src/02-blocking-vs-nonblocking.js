import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// ES Modules don't have __dirname built in.
// import.meta.url is this file's URL, fileURLToPath turns it into a normal folder path,
// and path.dirname() gets the folder containing this file.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const booksPath = path.join(__dirname, '..', 'data', 'books.json'); // safely join path across Windows/Mac/Linux

console.log('--- 1. BLOCKING (readFileSync) ---');
// readFileSync freezes the code on this line until the whole file is read (runs A -> B -> C)
console.log('[Sync] A - Bắt đầu đọc file đồng bộ');
const syncRaw = readFileSync(booksPath, 'utf-8'); // returns plain text
const syncBooks = JSON.parse(syncRaw); // converts JSON text into a real JS array
console.log('[Sync] B - Đọc xong', syncBooks.length, 'sách');
console.log('[Sync] C - Chạy SAU khi B hoàn thành!\n');

console.log('--- 2. NON-BLOCKING (fs/promises + async/await) ---');
// readFile from 'node:fs/promises' runs in the background so line 2 doesn't have to wait (runs 1 -> 2 -> 3)
console.log('[Async] 1 - Bắt đầu gọi đọc file');

// "async" lets us use "await" inside this function.
// "await" pauses ONLY inside this function until the Promise finishes reading the file.
async function loadBooksAsync() {
  try {
    const raw = await readFile(booksPath, 'utf-8');
    console.log('[Async] 3 - Đọc xong', JSON.parse(raw).length, 'sách');
  } catch (error) {
    // If the file is missing or unreadable, we catch the error instead of crashing
    console.error('[Async] Lỗi đọc file:', error.message);
  }
}

loadBooksAsync();
console.log('[Async] 2 - CHẠY NGAY, không chờ I/O!');
