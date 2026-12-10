const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 });
const shortDate = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });
const dateTime = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

export const formatPrice = (amount: number): string => rupees.format(amount);

export const formatDate = (iso: string): string => shortDate.format(new Date(iso));

export const formatDateTime = (iso: string): string => dateTime.format(new Date(iso));

export const plural = (count: number, one: string, many = `${one}s`): string => `${count} ${count === 1 ? one : many}`;

export const titleCase = (value: string): string =>
  value.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export const whatsappLink = (number: string, message?: string): string => {
  const digits = number.replace(/\D/g, "");
  const withCountry = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${withCountry}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
};

/** Every category a product sits in, as one label ("Candles · Gift Sets"). */
export const categoryLabel = (product: { categoryName: string; categories?: { name: string }[] }): string =>
  product.categories?.length ? product.categories.map((c) => c.name).join(" · ") : product.categoryName;
