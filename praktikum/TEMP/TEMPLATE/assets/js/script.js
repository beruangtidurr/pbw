document.addEventListener('DOMContentLoaded', () => {
  const titleInput = document.getElementById('title');
  const addTodoBtn = document.getElementById('add-todo-btn');
  const todoListContainer = document.getElementById('todo-list-container');
  const todoForm = document.getElementById('todo-form')


  titleInput.addEventListener('input', () => {
    if(titleInput.value.length > 0 && titleInput.value.length < 4){
      titleInput.classList.add('error')
    } else {
      titleInput.classList.remove('error')
    }
  });


  addTodoBtn.addEventListener('click', () =>{
    const newTodoInput = document.createElement('input');
    newTodoInput.type = 'text'
    newTodoInput.name = 'todo-item'
    newTodoInput.placeholder = 'Enter a to-do item'
    todoListContainer.appendChild(newTodoInput)
  });

  todoForm.addEventListener('submit', () => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const todoInputElements = document.querySelectorAll('input[name="todo-item"]');

    const todos = [];
    todoInputElements.forEach(input => {
      const value = input.value.trim();
      if(value) {
        todos.push(value);
      }
    })

    const myTodo = new Todo(title,todos);

    if(myTodo.validateLength()){
      console.log(`Validating..`)

      const jsonOutput = myTodo.toJSON();
      console.log(jsonOutput)
    }
  })
})
