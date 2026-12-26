export const categories = [
  { slug: "men", label: "Men" },
  { slug: "women", label: "Women" },
  { slug: "jewelry", label: "Jewelry" },
  { slug: "electronics", label: "Electronics" },
]

export function categoryLabel(slug) {
  return categories.find((item) => item.slug === slug).label
}
