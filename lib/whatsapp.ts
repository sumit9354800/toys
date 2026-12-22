import { site } from "@/data/site";
import { formatPrice } from "@/lib/format";
import type { CartLine } from "@/lib/cart";

export type Customer = { name: string; phone: string; address: string; pincode: string };

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const helloUrl = whatsappUrl(`Hi ${site.name}! I saw your toys online and have a question.`);

function describeLine({ product, colour, quantity }: CartLine, index: number) {
  const name = product.colours.length > 1 ? `${product.name} (${colour.name})` : product.name;
  return `${index + 1}. ${name}\n   ${quantity} x ${formatPrice(product.price)} = ${formatPrice(product.price * quantity)}`;
}

export function productMessage(line: CartLine) {
  return [
    `Hi ${site.name}! I'd like to order:`,
    "",
    describeLine(line, 0),
    "",
    "Please confirm stock, final price and delivery.",
  ].join("\n");
}

export function orderMessage(lines: CartLine[], total: number, customer: Customer) {
  return [
    `Hi ${site.name}! I'd like to order:`,
    "",
    ...lines.map(describeLine),
    "",
    `Items total: ${formatPrice(total)}`,
    "",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}`,
    `Pincode: ${customer.pincode}`,
    "",
    "Please confirm stock, final price and delivery.",
  ].join("\n");
}
