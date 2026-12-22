import { categoryName, interests, products, type InterestId, type Product } from "@/data/products";

export const ageBands = [
  { id: "3-5", name: "3 to 5 years", min: 3, max: 5 },
  { id: "6-8", name: "6 to 8 years", min: 6, max: 8 },
  { id: "9-12", name: "9 to 12 years", min: 9, max: 12 },
  { id: "13-16", name: "13 and up", min: 13, max: 16 },
] as const;

export const budgets = [
  { id: "under-999", name: "Under ₹999", min: 0, max: 999 },
  { id: "under-1999", name: "Under ₹1,999", min: 0, max: 1999 },
  { id: "under-4999", name: "Under ₹4,999", min: 0, max: 4999 },
  { id: "premium", name: "Premium", min: 5000, max: Infinity },
] as const;

export const sorts = [
  { id: "featured", name: "Featured" },
  { id: "price-low", name: "Price: low to high" },
  { id: "price-high", name: "Price: high to low" },
  { id: "name", name: "Name: A to Z" },
] as const;

export type Filters = {
  q: string;
  category: string;
  age: string;
  price: string;
  sort: string;
};

type Band = { min: number; max: number };

const fitsAge = (product: Product, band: Band) => product.ageMin <= band.max && product.ageMax >= band.min;
const fitsBudget = (product: Product, band: Band) => product.price >= band.min && product.price <= band.max;

function matchesSearch(product: Product, query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const text = [
    product.name,
    categoryName(product.category),
    product.description,
    ...product.colours.map((colour) => colour.name),
    ...product.interests.map((id) => interests.find((interest) => interest.id === id)?.name ?? ""),
  ]
    .join(" ")
    .toLowerCase();
  return words.every((word) => text.includes(word));
}

export function filterProducts({ q, category, age, price, sort }: Filters) {
  const ageBand = ageBands.find((band) => band.id === age);
  const budget = budgets.find((band) => band.id === price);
  const result = products.filter(
    (product) =>
      matchesSearch(product, q) &&
      (!category || product.category === category) &&
      (!ageBand || fitsAge(product, ageBand)) &&
      (!budget || fitsBudget(product, budget)),
  );
  // Toys with the search word in their name come before looser matches.
  if (q.trim()) {
    const inName = (product: Product) => Number(product.name.toLowerCase().includes(q.trim().toLowerCase()));
    result.sort((a, b) => inName(b) - inName(a));
  }
  if (sort === "price-low") result.sort((a, b) => a.price - b.price);
  if (sort === "price-high") result.sort((a, b) => b.price - a.price);
  if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));
  return result;
}

export type GiftAnswers = { age: string; budget: string; interest: InterestId };

const TOTAL_RESULTS = 4;

/** Exact matches, topped up with the closest alternatives so the list is never empty. */
export function findGifts({ age, budget, interest }: GiftAnswers) {
  const ageBand = ageBands.find((band) => band.id === age) ?? ageBands[0];
  const priceBand = budgets.find((band) => band.id === budget) ?? budgets[0];

  const scored = products.map((product) => {
    const ageFits = fitsAge(product, ageBand);
    const priceFits = fitsBudget(product, priceBand);
    const interestFits = product.interests.includes(interest);
    const overBudget = Math.max(0, product.price - priceBand.max, priceBand.min - product.price);
    return {
      product,
      exact: ageFits && priceFits && interestFits,
      score: (interestFits ? 5 : 0) + (ageFits ? 3 : 0) + (priceFits ? 4 : 0) - overBudget / 1500,
    };
  });
  scored.sort((a, b) => b.score - a.score);

  const exact = scored.filter((item) => item.exact).map((item) => item.product);
  const close = scored
    .filter((item) => !item.exact)
    .slice(0, Math.max(2, TOTAL_RESULTS - exact.length))
    .map((item) => item.product);
  return { exact, close };
}
