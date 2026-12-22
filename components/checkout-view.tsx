"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { useHydrated, useShop } from "@/lib/store";
import { tidyCustomer, validateCustomer } from "@/lib/validate";
import { orderMessage, whatsappUrl, type Customer } from "@/lib/whatsapp";
import { CheckoutSteps } from "@/components/checkout-steps";
import { EmptyState } from "@/components/empty-state";
import { WhatsAppIcon } from "@/components/icons";
import { ProductTile } from "@/components/product-image";
import { PurchaseBar, purchaseButton } from "@/components/purchase-bar";

type FieldName = keyof Customer;

const fields: {
  name: FieldName;
  label: string;
  hint?: string;
  autoComplete: string;
  inputMode?: "tel" | "numeric";
  type?: string;
}[] = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "phone", label: "Mobile number", autoComplete: "tel-national", inputMode: "tel", type: "tel" },
  { name: "address", label: "Address", hint: "House number, street, area and city", autoComplete: "street-address" },
  { name: "pincode", label: "Pincode", autoComplete: "postal-code", inputMode: "numeric" },
];

const fieldOrder = fields.map((field) => field.name);

export function CheckoutView() {
  const { lines, total } = useCart();
  const hydrated = useHydrated();
  const clearCart = useShop((state) => state.clearCart);
  const [values, setValues] = useState<Customer>({ name: "", phone: "", address: "", pincode: "" });
  const [checked, setChecked] = useState<Partial<Record<FieldName, boolean>>>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const sentHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sentUrl) sentHeading.current?.focus();
  }, [sentUrl]);

  if (!hydrated) return <div className="min-h-[60vh]" />;

  if (sentUrl) {
    return (
      <>
        <CheckoutSteps current={2} />
        <div className="mx-auto max-w-[560px] rounded-panel bg-mint px-6 py-10 text-center">
          <WhatsAppIcon size={48} className="mx-auto" />
          <h2 ref={sentHeading} tabIndex={-1} className="mt-4 text-[26px] leading-tight outline-none">
            Now press send in WhatsApp
          </h2>
          <p className="mx-auto mt-2 max-w-[40ch]">
            Your list is typed out and ready. The shop will reply with stock, final price and delivery details.
          </p>
          <a
            href={sentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${purchaseButton} mx-auto mt-6 w-full max-w-[320px]`}
          >
            Open WhatsApp again
          </a>
          <div className="mt-3 flex flex-wrap justify-center gap-x-6">
            <button
              type="button"
              onClick={() => setSentUrl(null)}
              className="min-h-11 rounded font-semibold underline underline-offset-4"
            >
              Change details
            </button>
            <button
              type="button"
              onClick={() => {
                clearCart();
                setSentUrl(null);
              }}
              className="min-h-11 rounded font-semibold underline underline-offset-4"
            >
              I have sent it, empty my cart
            </button>
          </div>
        </div>
      </>
    );
  }

  if (lines.length === 0) {
    return (
      <EmptyState
        picture="koool-16-inch-trolley"
        title="Cart abhi khaali hai"
        text="Add a toy first, then come back here to order."
      />
    );
  }

  const errors = validateCustomer(values);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setChecked({ name: true, phone: true, address: true, pincode: true });
    const firstError = fieldOrder.find((name) => errors[name]);
    if (firstError) {
      form.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }
    const url = whatsappUrl(orderMessage(lines, total, tidyCustomer(values)));
    const opened = window.open(url, "_blank");
    if (opened) {
      opened.opener = null;
      setSentUrl(url);
    } else {
      // Pop-ups blocked, as in some in-app browsers: open in this tab instead.
      window.location.assign(url);
    }
  }

  return (
    <>
      <CheckoutSteps current={1} />
      <div className="grid gap-8 md:grid-cols-[1fr_320px] md:items-start md:gap-10 lg:grid-cols-[1fr_400px] lg:gap-16">
        <form ref={form} id="checkout-form" noValidate onSubmit={submit}>
          <h2 className="text-[24px] leading-tight">Where should it go?</h2>
          <div className="mt-4 space-y-5">
            {fields.map(({ name, label, hint, ...input }) => {
              const error = checked[name] ? errors[name] : undefined;
              const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;
              const shared = {
                id: name,
                name,
                value: values[name],
                required: true,
                "aria-invalid": Boolean(error),
                "aria-describedby": describedBy,
                onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                  setValues((previous) => ({ ...previous, [name]: event.target.value })),
                onBlur: () => {
                  if (values[name]) setChecked((previous) => ({ ...previous, [name]: true }));
                },
                className:
                  "mt-1.5 block w-full rounded-[16px] border-2 border-[#8d94a6] bg-white px-4 text-[17px] aria-[invalid=true]:border-[#b3261e]",
              };
              return (
                <div key={name}>
                  <label htmlFor={name} className="font-semibold">
                    {label}
                  </label>
                  {hint && (
                    <p id={`${name}-hint`} className="text-[15px] leading-tight text-muted">
                      {hint}
                    </p>
                  )}
                  {name === "address" ? (
                    <textarea {...shared} rows={3} autoComplete={input.autoComplete} className={`${shared.className} py-3`} />
                  ) : (
                    <input {...shared} {...input} className={`${shared.className} h-13`} />
                  )}
                  {error && (
                    <p id={`${name}-error`} className="mt-1 font-semibold text-[#b3261e]">
                      {error}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-[15px] text-muted">
            These details are only used to write your WhatsApp message. This site does not store them.
          </p>
        </form>

        <section aria-labelledby="order-title" className="rounded-card bg-white p-5 shadow-card md:sticky md:top-28 md:p-6">
          <h2 id="order-title" className="text-[22px] leading-tight">
            Your order
          </h2>
          <ul className="mt-4 space-y-3">
            {lines.map(({ product, colour, quantity }) => (
              <li key={`${product.slug}-${colour.id}`} className="flex items-center gap-3">
                <ProductTile product={product} alt="" sizes="64px" className="size-16 shrink-0 rounded-[14px]" />
                <p className="min-w-0 flex-1 leading-snug">
                  {product.name}
                  <span className="block text-[15px] text-muted">
                    {product.colours.length > 1 && `${colour.name}, `}
                    {quantity} x {formatPrice(product.price)}
                  </span>
                </p>
                <p className="font-semibold">{formatPrice(product.price * quantity)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between border-t border-line pt-4 text-[20px] font-bold">
            <span>Items total</span>
            <span>{formatPrice(total)}</span>
          </p>
          <p className="mt-1 text-[15px] text-muted">The shop confirms stock and delivery on WhatsApp.</p>
          <button type="submit" form="checkout-form" className={`${purchaseButton} mt-5 w-full max-md:hidden`}>
            <WhatsAppIcon size={22} />
            Continue on WhatsApp
          </button>
        </section>

        <PurchaseBar total={total}>
          <button type="submit" form="checkout-form" className={`${purchaseButton} flex-1`}>
            <WhatsAppIcon size={22} className="shrink-0 max-[350px]:hidden" />
            Continue on WhatsApp
          </button>
        </PurchaseBar>
      </div>
    </>
  );
}
