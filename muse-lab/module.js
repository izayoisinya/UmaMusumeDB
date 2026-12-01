// Muse Space experiment: external ES module loaded from GitHub Pages
export const LAB_VERSION = "1.0.0";
export function checkoutTotal(prices) {
  return prices.reduce((a, b) => a + b, 0);
}
export function labGreeting(name) {
  return "外部モジュール実行OK: " + name + " (v" + LAB_VERSION + ")";
}
window.__MUSE_LAB_MODULE__ = { LAB_VERSION, loadedAt: new Date().toISOString() };
