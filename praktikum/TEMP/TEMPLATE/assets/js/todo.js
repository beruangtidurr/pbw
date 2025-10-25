class Todo {
  constructor(title, todos) {
    this.title = title;
    this.todos = todos;
  }

  validateLength() {
    const isTitleValid = this.title.length >= 4;
    const hasAtLeastOneTodo = this.todos.length >= 1;
    return isTitleValid && hasAtLeastOneTodo;
  }

  toJSON() {
    const data = {
      title : this.title,
      todos : this.todos
    }

    return JSON.stringify(data);
  }
}
