/** Notes that an item was ordered from the supplier, or takes the note back. */
export default async ({ id, ordered }, { store }) => {
  if (!ordered) return store("records.remove", { type: "order", key: id })
  const { name } = await store("me")
  await store("records.put", { type: "order", key: id, data: { by: name, at: Date.now() } })
}
