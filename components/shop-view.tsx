"use client";

import { Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories, getProduct } from "@/data/products";
import { ageBands, budgets, filterProducts, sorts, type Filters } from "@/lib/filters";
import { helloUrl } from "@/lib/whatsapp";
import { ProductGrid } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";

/** Filters live in the web address, so links from the homepage work and results can be shared. */
function updateAddress(changes: Partial<Filters>) {
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const query = params.toString();
  window.history.replaceState(null, "", query ? `/shop?${query}` : "/shop");
}

/**
 * Reads the filters from the address. It sits in its own Suspense boundary and
 * draws nothing, so the full list stays in the first HTML and is not drawn twice.
 */
function ReadAddress({ onRead }: { onRead: (query: string) => void }) {
  const query = useSearchParams().toString();
  useLayoutEffect(() => onRead(query), [query, onRead]);
  return null;
}

function Choices({
  legend,
  name,
  value,
  options,
  anyLabel,
  prefix,
}: {
  legend: string;
  name: "age" | "price";
  value: string;
  options: readonly { id: string; name: string }[];
  anyLabel: string;
  /** Keeps radio group names unique between the sidebar and the sheet. */
  prefix: string;
}) {
  return (
    <fieldset>
      <legend className="font-display text-[19px] leading-tight font-bold">{legend}</legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {[{ id: "", name: anyLabel }, ...options].map((option) => (
          <label
            key={option.id}
            className="relative flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-[16px] has-checked:border-navy has-checked:bg-navy has-checked:font-semibold has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-navy"
          >
            <input
              type="radio"
              name={`${prefix}-${name}`}
              value={option.id}
              checked={value === option.id}
              onChange={() => updateAddress({ [name]: option.id })}
              className="absolute inset-0 cursor-pointer appearance-none rounded-full outline-none"
            />
            {option.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Photo shortcuts for the most used filter. */
function CategoryRail({ value }: { value: string }) {
  const options = [{ id: "", name: "All toys", cover: "rc-monster-truck" }, ...categories];
  return (
    <div role="group" aria-label="Category" className="no-scrollbar -mx-4 mt-4 flex items-start gap-1.5 overflow-x-auto px-4 py-1 md:-mx-8 md:mt-7 md:gap-4 md:px-8 lg:col-span-2">
      {options.map((option) => {
        const cover = getProduct(option.cover);
        const active = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => updateAddress({ category: option.id })}
            className="press w-[88px] shrink-0 rounded-card pb-1 text-center text-[15px] leading-tight focus-visible:outline-offset-0 md:w-[124px] md:text-[17px]"
          >
            <span
              className={`mx-auto mb-1.5 block size-[76px] rounded-full p-2.5 md:size-[108px] md:p-4 ${active ? "bg-highlight" : "bg-mint"}`}
            >
              {cover && <ProductImage product={cover} alt="" sizes="(min-width: 768px) 80px, 56px" />}
            </span>
            <span className={active ? "font-bold" : ""}>{option.name}</span>
          </button>
        );
      })}
    </div>
  );
}

function AllFilters({ filters, prefix }: { filters: Filters; prefix: string }) {
  return (
    <div className="space-y-7">
      <Choices prefix={prefix} legend="Age" name="age" value={filters.age} options={ageBands} anyLabel="Any age" />
      <Choices prefix={prefix} legend="Price" name="price" value={filters.price} options={budgets} anyLabel="Any price" />
    </div>
  );
}

const noFilters = { category: "", age: "", price: "" };

export function ShopView() {
  const [query, setQuery] = useState("");
  const params = new URLSearchParams(query);
  const read = (key: keyof Filters) => params.get(key) ?? "";
  const filters: Filters = {
    q: read("q"),
    category: read("category"),
    age: read("age"),
    price: read("price"),
    sort: read("sort"),
  };
  const sheet = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);

  // Keep the box in step when the address changes from outside, such as a footer link.
  useEffect(() => {
    if (search.current && document.activeElement !== search.current) search.current.value = filters.q;
  }, [filters.q]);

  const results = filterProducts(filters);
  const category = categories.find(({ id }) => id === filters.category);
  const active = [
    { key: "age", option: ageBands.find(({ id }) => id === filters.age) },
    { key: "price", option: budgets.find(({ id }) => id === filters.price) },
  ].filter((item) => item.option);
  const countLabel = `${results.length} ${results.length === 1 ? "toy" : "toys"}`;

  function clearAll() {
    if (search.current) search.current.value = "";
    updateAddress({ q: "", ...noFilters });
  }

  return (
    <div className="wrap grid gap-x-10 pt-5 pb-14 md:pt-10 lg:grid-cols-[250px_1fr]">
      <Suspense>
        <ReadAddress onRead={setQuery} />
      </Suspense>
      <h1 className="section-title lg:col-span-2">{category?.name ?? "All toys"}</h1>
      <CategoryRail value={filters.category} />

      <aside aria-label="Filters" className="hidden pt-7 lg:block">
        <div className="sticky top-28">
          <AllFilters filters={filters} prefix="side" />
        </div>
      </aside>

      <div className="min-w-0 pt-3 lg:pt-7">
        <div className="flex flex-wrap gap-2.5">
          <div role="search" className="relative w-full md:w-auto md:flex-1">
            <Search size={20} aria-hidden="true" className="pointer-events-none absolute top-3.5 left-4 text-teal" />
            <input
              ref={search}
              type="search"
              aria-label="Search toys"
              placeholder="Search by name, colour or category"
              defaultValue={filters.q}
              autoComplete="off"
              enterKeyHint="search"
              onChange={(event) => updateAddress({ q: event.target.value })}
              onKeyDown={(event) => event.key === "Enter" && event.currentTarget.blur()}
              className="h-12 w-full rounded-full border border-line bg-white pr-4 pl-12 text-ellipsis placeholder:text-muted"
            />
          </div>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => sheet.current?.showModal()}
            className="press flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 font-semibold md:flex-none lg:hidden"
          >
            <SlidersHorizontal size={19} aria-hidden="true" className="text-teal" />
            Filters
            {active.length > 0 && (
              <span className="grid size-6 place-items-center rounded-full bg-highlight text-[14px] leading-none font-bold">
                {active.length}
              </span>
            )}
          </button>
          <select
            aria-label="Sort toys"
            value={filters.sort || "featured"}
            onChange={(event) => updateAddress({ sort: event.target.value === "featured" ? "" : event.target.value })}
            className="h-12 min-w-0 flex-[1.3] rounded-full border border-line bg-white px-4 font-semibold md:flex-none"
          >
            {sorts.map((sort) => (
              <option key={sort.id} value={sort.id}>
                {sort.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 mb-3 flex min-h-11 flex-wrap items-center gap-2">
          <p role="status" className="mr-1 text-muted">
            {countLabel}
          </p>
          {active.map(({ key, option }) => (
            <button
              key={key}
              type="button"
              aria-label={`Remove filter: ${option?.name}`}
              onClick={() => updateAddress({ [key]: "" })}
              className="press flex min-h-11 items-center gap-1.5 rounded-full bg-highlight pr-3 pl-4 text-[15px] font-semibold"
            >
              {option?.name}
              <X size={16} strokeWidth={2.5} aria-hidden="true" />
            </button>
          ))}
        </div>

        {results.length > 0 ? (
          <ProductGrid products={results} headingLevel="h2" preloadFirst={2} />
        ) : (
          <div className="rounded-panel bg-butter px-6 py-12 text-center">
            <h2 className="text-[24px] leading-tight">Yeh wala nahi mila</h2>
            <p className="mx-auto mt-2 max-w-[38ch]">
              No toy matches this search. Clear the filters, or ask us on WhatsApp if you saw it in a reel.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={clearAll} className="press h-12 rounded-full bg-navy px-6 font-semibold text-white">
                Show all toys
              </button>
              <a
                href={helloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex h-12 items-center rounded-full border-2 border-navy px-6 font-semibold"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>

      <dialog
        ref={sheet}
        aria-labelledby="sheet-title"
        onClick={(event) => event.target === event.currentTarget && sheet.current?.close()}
        className="sheet fixed inset-x-0 top-auto bottom-0 m-0 max-h-[86dvh] w-full max-w-none overflow-hidden rounded-t-panel bg-cream p-0"
      >
        <div className="flex max-h-[86dvh] flex-col">
          <div className="flex items-center justify-between px-5 pt-4 pb-2">
            <h2 id="sheet-title" className="text-[24px] leading-none">
              Filters
            </h2>
            <button type="button" aria-label="Close filters" onClick={() => sheet.current?.close()} className="press grid size-11 place-items-center rounded-full bg-white">
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <div className="overflow-y-auto overscroll-contain px-5 pt-2 pb-6">
            <AllFilters filters={filters} prefix="sheet" />
          </div>
          <div className="flex gap-3 border-t border-line bg-white px-5 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))]">
            <button type="button" onClick={() => updateAddress(noFilters)} className="press h-13 rounded-full border-2 border-navy px-6 font-semibold">
              Clear
            </button>
            <button type="button" onClick={() => sheet.current?.close()} className="press h-13 flex-1 rounded-full bg-navy font-semibold text-white">
              {results.length > 0 ? `Show ${countLabel}` : "No matches, close"}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
