import {
  getAllCategories,
  getAllBooks,
  getBooksByCategory,
  getBookById,
} from './services/dataFileService.js';
import { formatVND } from './utils/format.js';

async function main() {
  // Promise.all starts all 4 async calls at the same time and waits until all finish.
  // The [categories, books, ...] on the left unpacks the 4 results in the exact same order.
  const [categories, books, litBooks, firstBook] = await Promise.all([
    getAllCategories(),
    getAllBooks(),
    getBooksByCategory('van-hoc'),
    getBookById('b-01'),
  ]);

  // Backticks (`...`) let us drop variables straight into text with ${...}
  console.log(`Tổng danh mục : ${categories.length}`);
  console.log(`Tổng số sách  : ${books.length}`);
  console.log(`Sách Văn học  : ${litBooks.length} cuốn`);
  // ?. prevents a crash if firstBook is undefined; ?? 0 uses 0 if price is missing
  console.log(
    `Sách b-01     : ${firstBook?.title} - ${formatVND(firstBook?.price ?? 0)}`
  );
}

main().catch((error) => {
  console.error('Lỗi khi kiểm thử dataFileService:', error);
  process.exit(1);
});
