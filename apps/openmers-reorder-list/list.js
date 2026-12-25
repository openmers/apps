/** Everything at or below the shop's low stock limit, with who ordered it. */
export default async (_, { store }) => {
  const { items } = await store("stock.levels.list", { lowOnly: true, limit: 100 })
  const orders = await store("records.list", { type: "order" })
  const ordered = new Map(orders.map(({ key, data }) => [key, data]))
  return items.map(({ variantId, productName, sku, available }) => ({
    id: variantId,
    name: productName,
    sku,
    left: available,
    ordered: ordered.get(variantId) ?? null,
  }))
}
