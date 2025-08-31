// DTO για Έργο (Project)
export function toProjectDTO(projectDoc) {
  if (!projectDoc) return null
  return {
    id: projectDoc._id.toString(),
    name: projectDoc.name,
    description: projectDoc.description,
    owner: projectDoc.owner?.toString?.() || projectDoc.owner,
    members: (projectDoc.members || []).map((m) => m.toString()),
    createdAt: projectDoc.createdAt,
    updatedAt: projectDoc.updatedAt
  }
}
