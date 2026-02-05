import { useDispatch } from "react-redux";
import { deleteTodo } from "../Features/TodoSlice";

const TodoItem = ({ todo }) => {

  const dispatch = useDispatch();

  return (
    <div style={{ marginTop: "10px" }}>
      {todo.text}
      <button 
        onClick={() => dispatch(deleteTodo(todo.id))}
        style={{ marginLeft: "10px" }}
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
