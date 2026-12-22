import type { Customer } from "@/lib/whatsapp";

/** "+91 98914-49177" or "09891449177" -> "9891449177" */
export function cleanPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export function validateCustomer(values: Customer) {
  const errors: Partial<Record<keyof Customer, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name.";
  if (!/^[6-9]\d{9}$/.test(cleanPhone(values.phone))) errors.phone = "Enter a 10-digit mobile number.";
  if (values.address.trim().length < 10) errors.address = "Enter your full address, with house number and area.";
  if (!/^[1-9]\d{5}$/.test(values.pincode.replace(/\s/g, ""))) errors.pincode = "Enter a 6-digit pincode.";
  return errors;
}

export function tidyCustomer(values: Customer): Customer {
  return {
    name: values.name.trim().replace(/\s+/g, " "),
    phone: cleanPhone(values.phone),
    address: values.address.trim().replace(/\s*\n\s*/g, ", ").replace(/,\s*,/g, ","),
    pincode: values.pincode.replace(/\s/g, ""),
  };
}
