import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TodoProvider } from "./context/TodoContext";
import { AppLayout } from "./components/Layout";
import { TodoPage } from "./pages/TodoPage";
import { StatsPage } from "./pages/StatsPage";

export default function App() {
  return (
    <BrowserRouter>
      <TodoProvider>
        <AppLayout>
          <Routes>
            <Route path="/" element={<TodoPage />} />
            <Route path="/active" element={<TodoPage />} />
            <Route path="/done" element={<TodoPage />} />
            <Route path="/stats" element={<StatsPage />} />
          </Routes>
        </AppLayout>
      </TodoProvider>
    </BrowserRouter>
  );
}
// Cấu hình router


