
import TodoItem from "./TodoItem";

function TodoList({ sectionTitle, todos }) {
  return (
    <section className="todo-section">
      <h2 className="section-title">{sectionTitle}</h2>
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem 
            key={todo.id} 
            text={todo.text} 
            priority={todo.priority}
            createdAt={todo.createdAt}
          />
        ))}
      </ul>
    </section>
  );
}

export default TodoList;