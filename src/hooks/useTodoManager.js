import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../api/todoApi";

export function useTodoManager() {
  // --- 1. State (Các kho lưu trữ) ---
  const [todos, setTodos] = useState([]);
  const [textInput, setTextInput] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isInitialized, setIsInitialized] = useState(false);

  // --- 2. Side Effects (Xử lý ngoài lề: Tải & Lưu) ---

  // Tải dữ liệu từ LocalStorage khi khởi chạy
  useEffect(() => {
    let isMounted = true;
    async function initData() {
      try {
        setLoading(true);
        const data = await api.getTodos();
        if (isMounted) setTodos(data);
      } catch {
        if (isMounted) setErrorMessage("Lỗi: Không thể lấy dữ liệu!");
      } finally {
        if (isMounted) {
          setLoading(false);
          setIsInitialized(true);
        }
      }
    }
    initData();
    return () => (isMounted = false);
  }, []);

  // Tự động lưu mỗi khi danh sách Todos thay đổi
  useEffect(() => {
    if (!isInitialized) return;
    async function autoSave() {
      try {
        setIsSaving(true);
        await api.saveTodos(todos);
      } catch {
        setErrorMessage("Lỗi: Không thể lưu tự động!");
      } finally {
        setIsSaving(false);
      }
    }
    autoSave();
  }, [todos, isInitialized]);

  // --- 3. Actions (Các hành động của người dùng) ---

  const handleAddTodo = useCallback(() => {
    const cleanText = textInput.trim();
    if (!cleanText) {
      setErrorMessage("Vui lòng nhập nội dung!");
      return;
    }

    const isExist = todos.some((t) => t.title.toLowerCase() === cleanText.toLowerCase());
    if (isExist) {
      setErrorMessage("Nội dung này đã có rồi!");
      return;
    }

    const newItem = {
      id: crypto.randomUUID(),
      title: cleanText,
      completed: false,
    };

    setTodos((prev) => [newItem, ...prev]);
    setTextInput("");
    setErrorMessage("");
  }, [textInput, todos]);

  const handleDeleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleToggleStatus = useCallback((id) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  }, []);

  const handleEditTodo = useCallback((id) => {
    const item = todos.find((t) => t.id === id);
    if (!item) return;

    const newValue = prompt("Sửa nội dung:", item.title);
    if (newValue === null || newValue.trim() === "") return;

    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: newValue.trim() } : t))
    );
  }, [todos]);

  const handleClearDone = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }, []);

  // --- 4. Stats (Số liệu thống kê) ---
  const statistics = useMemo(() => {
    const total = todos.length;
    const done = todos.filter((t) => t.completed).length;
    return {
      total,
      done,
      active: total - done,
    };
  }, [todos]);

  return {
    todos,
    textInput,
    setTextInput,
    searchKeyword,
    setSearchKeyword,
    loading,
    isSaving,
    errorMessage,
    setErrorMessage,
    handleAddTodo,
    handleDeleteTodo,
    handleToggleStatus,
    handleEditTodo,
    handleClearDone,
    statistics,
  };
}
