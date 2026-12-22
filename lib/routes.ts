/** Pages with their own sticky purchase bar and back button on mobile. */
export function hasPurchaseBar(pathname: string) {
  return pathname === "/cart" || pathname === "/checkout" || pathname.startsWith("/product/");
}
