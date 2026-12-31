import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Build the path to /data from this file's location so it works no matter where you run Node.
// '..' means "go up one folder" (services -> src -> AdvancedWebProject -> data).
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', '..', 'data');

// Read a JSON file asynchronously and turn its text into a JS object/array
async function readJsonFile(fileName) {
  const filePath = path.join(DATA_DIR, fileName);
  const raw = await readFile(filePath, 'utf-8'); // wait for file text without blocking Node
  return JSON.parse(raw); // convert JSON string -> JS data
}

export async function getAllCategories() {
  return readJsonFile('categories.json');
}

export async function getAllBooks() {
  return readJsonFile('books.json');
}

// If no category is given, return all books.
// Otherwise, .filter() builds a new array keeping only books whose categorySlug matches.
export async function getBooksByCategory(categorySlug) {
  const books = await getAllBooks();
  if (!categorySlug) return books;
  return books.filter((book) => book.categorySlug === categorySlug);
}

// .find() returns the FIRST book whose id matches, or undefined if none match
export async function getBookById(id) {
  const books = await getAllBooks();
  return books.find((book) => book.id === id);
}
