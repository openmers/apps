const en = {
  title: "Reorder list",
  hint: "Items at or below the low stock limit of your shop.",
  toOrder: "To order",
  onOrder: "On order",
  left: "left",
  by: "Ordered by",
  none: "Nothing is running low",
  noneHint: "Items appear here when their stock reaches the limit.",
}

const tr: typeof en = {
  title: "Sipariş edilecekler",
  hint: "Stoğu mağazanızın düşük stok sınırına inen ürünler.",
  toOrder: "Sipariş verilecek",
  onOrder: "Yolda",
  left: "kaldı",
  by: "Sipariş veren:",
  none: "Azalan ürün yok",
  noneHint: "Stoğu sınıra inen ürünler burada görünür.",
}

export const wordsOf = (lang: string) => (lang === "tr" ? tr : en)
