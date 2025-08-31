// DTO για Εργασία (Task)
export function toTaskDTO(taskDoc) {
  if (!taskDoc) return null
  return {
    id: taskDoc._id.toString(),
    title: taskDoc.title,
    description: taskDoc.description,
    status: taskDoc.status,
    dueDate: taskDoc.dueDate,
    project: taskDoc.project?.toString?.() || taskDoc.project,
    assignee: taskDoc.assignee ? taskDoc.assignee.toString() : null,
    createdAt: taskDoc.createdAt,
    updatedAt: taskDoc.updatedAt
  }
}
