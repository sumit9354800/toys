const rupees = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** 123456 -> ₹1,23,456 */
export function formatPrice(amount: number) {
  return `₹${rupees.format(amount)}`;
}

export function formatAge(min: number, max: number) {
  return `${min} to ${max} years`;
}

/** 9891449177 -> 98914 49177 */
export function formatPhone(phone: string) {
  return `${phone.slice(0, 5)} ${phone.slice(5)}`;
}
