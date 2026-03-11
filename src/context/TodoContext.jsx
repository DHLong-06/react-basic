import { createContext, useContext } from "react";
import { useTodoManager } from "../hooks/useTodoManager";

const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  // Lấy toàn bộ logic từ custom hook
  const todoLogic = useTodoManager();

  return (
    <TodoContext.Provider value={todoLogic}>
      {children}
    </TodoContext.Provider>
  );
}

// Hook để các component con lấy dữ liệu dễ dàng
// eslint-disable-next-line react-refresh/only-export-components
export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("Lỗi: useTodos phải nằm trong TodoProvider!");
  }
  return context;
}
