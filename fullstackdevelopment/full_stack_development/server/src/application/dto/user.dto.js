// DTO για Χρήστη
export function toUserDTO(userDoc) {
  if (!userDoc) return null
  return {
    id: userDoc._id.toString(),
    name: userDoc.name,
    email: userDoc.email,
    role: userDoc.role,
    createdAt: userDoc.createdAt,
    updatedAt: userDoc.updatedAt
  }
}
