interface Todo { title: string; desc: string; }

function updateTodo(todo: Partial<Todo>) {
    // todo.title and todo.desc are now optional (opposite of Required<Todo>)
    console.log(`${todo.title}, ${todo.desc}`)
}
updateTodo({  title: 'Buy milk'})

type TodoPreview = Pick<Todo, "title">;
// TodoPreview only has { title: string }

type TodoDesc = Omit<Todo, "title">;
// TodoDesc only has { desc: string }