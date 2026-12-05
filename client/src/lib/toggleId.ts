// Adds `id` to `ids`, or removes it if present. Mutates: for Immer drafts inside reducers.
export const toggleId = (ids: string[], id: string) => {
  const index = ids.indexOf(id)
  if (index === -1) ids.push(id)
  else ids.splice(index, 1)
}
