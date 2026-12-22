"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { categories, pickProducts, products, type Product } from "@/data/products";
import { popularSlugs } from "@/data/site";
import { filterProducts } from "@/lib/filters";
import { formatPrice } from "@/lib/format";
import { ProductTile } from "@/components/product-image";

function Results({ items, onPick }: { items: Product[]; onPick: () => void }) {
  return (
    <ul className="grid gap-1 md:grid-cols-2 md:gap-2">
      {items.map((product) => (
        <li key={product.slug}>
          <Link
            href={`/product/${product.slug}`}
            prefetch={false}
            onClick={onPick}
            className="flex items-center gap-3.5 rounded-[18px] p-1.5 hover:bg-white"
          >
            <ProductTile product={product} alt="" sizes="80px" className="size-19 shrink-0 rounded-[15px]" imageClassName="p-[7%]" />
            <span className="min-w-0 leading-snug">
              <span className="block font-semibold">{product.name}</span>
              <span className="text-[18px] font-bold">{formatPrice(product.price)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Opens a full-screen search with photos and prices as you type. */
export function SearchDialog({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={`flex h-11 items-center gap-2.5 rounded-full bg-white pr-4 pl-3.5 text-left text-muted ${className}`}
      >
        <Search size={20} strokeWidth={2.2} aria-hidden="true" className="shrink-0 text-teal" />
        <span className="truncate">Search {products.length} toys</span>
      </button>
      {open && <SearchPanel onClose={() => setOpen(false)} />}
    </>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const trimmed = query.trim();
  const found = trimmed ? filterProducts({ q: trimmed, category: "", age: "", price: "", sort: "" }) : [];
  const close = () => dialog.current?.close();

  useEffect(() => {
    // Not closed on cleanup: React runs effects twice in development, and the
    // late "close" event would shut the search again. Unmounting removes it.
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="Search toys"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && close()}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-cream p-0 md:mx-auto md:top-5 md:bottom-auto md:h-auto md:max-h-[86dvh] md:max-w-[760px] md:rounded-panel"
    >
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          close();
          router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
        }}
        className="sticky top-0 z-10 flex items-center gap-2 bg-cream px-4 pt-[calc(12px+env(safe-area-inset-top))] pb-3 md:px-6 md:pt-6"
      >
        <div className="relative flex-1">
          <Search size={21} strokeWidth={2.2} aria-hidden="true" className="pointer-events-none absolute top-4 left-4 text-teal" />
          <input
            autoFocus
            type="search"
            aria-label="Search toys"
            placeholder="Car, robot, doll..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
            enterKeyHint="search"
            className="h-13 w-full rounded-full bg-white pr-4 pl-12 text-[18px] shadow-card placeholder:text-muted"
          />
        </div>
        <button type="button" aria-label="Close search" onClick={close} className="press grid size-12 shrink-0 place-items-center rounded-full">
          <X size={24} aria-hidden="true" />
        </button>
      </form>

      <div className="px-4 pb-10 md:px-6 md:pb-7">
        {trimmed === "" && (
          <>
            <h2 className="pt-2 text-[21px]">Categories</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/shop?category=${category.id}`}
                    prefetch={false}
                    onClick={close}
                    className="press inline-flex min-h-11 items-center rounded-full bg-mint px-4 font-semibold"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-6 mb-1 text-[21px]">Start with these</h2>
            <Results items={pickProducts(popularSlugs)} onPick={close} />
          </>
        )}
        {trimmed !== "" && (
          <>
            <p role="status" className="px-1.5 py-2 text-muted">
              {found.length === 0
                ? "No toy with that name. Try a category or a colour."
                : `${found.length} ${found.length === 1 ? "toy" : "toys"}`}
            </p>
            <Results items={found.slice(0, 8)} onPick={close} />
            {found.length > 8 && (
              <button type="button" onClick={() => { close(); router.push(`/shop?q=${encodeURIComponent(trimmed)}`); }} className="press mt-4 h-12 w-full rounded-full bg-navy font-semibold text-white">
                See all {found.length}
              </button>
            )}
          </>
        )}
      </div>
    </dialog>
  );
}
