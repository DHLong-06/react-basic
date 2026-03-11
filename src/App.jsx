import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TodoProvider } from "./context/TodoContext";
import { Layout } from "./components/Layout";
import { TodoPage } from "./pages/TodoPage";
import { StatsPage } from "./pages/StatsPage";

export default function App() {
  return (
    <BrowserRouter>
      <TodoProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<TodoPage />} />
            <Route path="/active" element={<TodoPage />} />
            <Route path="/done" element={<TodoPage />} />
            <Route path="/stats" element={<StatsPage />} />
          </Routes>
        </Layout>
      </TodoProvider>
    </BrowserRouter>
  );
}
// Cấu hình router