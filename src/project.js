function Project(name) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.name = name;
  this.id = crypto.randomUUID();
}

export default Project;
