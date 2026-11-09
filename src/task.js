function Task(title, description, dueDate, priority, projectId) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.description = description;
  this.dueDate = new Date(dueDate);
  this.priority = priority;
  this.projectId = projectId;
  this.completed = false;
  this.id = crypto.randomUUID();
}

export default Task;
