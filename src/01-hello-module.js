// Pull two exported functions from format.js (always keep the .js extension in ES Modules)
import { formatVND, createSlug } from './utils/format.js';

const sampleBook = {
  title: 'Lập trình Node.js cơ bản',
  price: 120000,
};

// process gives info about the running Node.js program (version, V8 engine, etc.)
console.log('Node.js:', process.version);
console.log('V8     :', process.versions.v8);
console.log('Slug   :', createSlug(sampleBook.title));
console.log('Giá    :', formatVND(sampleBook.price));
