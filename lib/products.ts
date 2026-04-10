/**
 * @deprecated Use lib/catalog for store — kept for imports expecting PRODUCTS/getProduct
 */
export {
  KITS as PRODUCTS,
  formatAud,
  getKit as getProduct,
  type StoreKit as StoreProduct,
} from "./catalog";

export { KITS, ADDONS, getKit, getAddon } from "./catalog";
