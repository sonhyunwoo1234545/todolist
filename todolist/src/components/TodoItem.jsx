
function TodoItem({ text, priority, createdAt }) {
  const priorityClass = priority.toLowerCase(); 

  return (
    <li className="todo-item">
      <div className="todo-checkbox"></div>
      <div className="todo-info">
        <div className="todo-header">
          <span className={`todo-priority ${priorityClass}`}>
            [{priority}]
          </span>
          <span className="todo-text">{text}</span>
        </div>  
        <div className="todo-date">{createdAt}</div>
      </div>
    </li>
  );
}

export default TodoItem;