// Turn a plain number into Vietnamese Dong, e.g. 120000 -> "120.000 ₫"
export function formatVND(amount) {
  // Step 1: Build a formatter object using JS's built-in Intl (Internationalization) toolbox.
  // 'vi-VN' uses Vietnamese number rules (dots for thousands: 120.000).
  // style: 'currency' + currency: 'VND' adds the ₫ symbol and formats it as money.
  const formatter = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  });

  // Step 2: Run .format() on that object with our number, then send the text back.
  const result = formatter.format(amount);
  return result;
}

// Turn a Vietnamese title into a clean URL slug
// e.g. "Lập trình Node.js cơ bản" -> "lap-trinh-node.js-co-ban"
export function createSlug(text) {
  const lower = text.toLowerCase(); // make everything lowercase

  // normalize('NFD') splits accented letters into base letter + accent mark (e.g. "ấ" -> "a" + mark)
  // replace(/[\u0300-\u036f]/g, '') deletes all of those accent marks (/g means "all matches")
  const noAccents = lower.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // 'đ' isn't split by normalize, so replace it manually
  const noD = noAccents.replace(/đ/g, 'd');

  // trim() removes extra spaces at the start/end, then /\s+/g turns any spaces in the middle into '-'
  return noD.trim().replace(/\s+/g, '-');
}
