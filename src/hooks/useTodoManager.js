import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../api/todoApi";

export function useTodoManager() {
  // --- 1. State ---
  const [todos, setTodos] = useState([]);
  const [textInput, setTextInput] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isInitialized, setIsInitialized] = useState(false);

  // --- 2. Side Effects ---

  // Tải dữ liệu từ Postgres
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

  // Tự động lưu (Cạm bẫy: Cần cẩn thận khi dùng với Postgres thật)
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

  // --- 3. Actions ---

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

  // SỬA TẠI ĐÂY: Để chuẩn bị cho Xóa Thật
  const handleDeleteTodo = useCallback(async (id) => {
    try {
      // Sau này bạn thêm api.deleteTodo(id) ở đây
  await api.deleteTodo(id);   
   setTodos((prev)=> prev.filter((item)=> item.id !== id));
   console.log("Đã xóa vĩnh viễn cả trên web và trong docker");
    } catch(error){
      setErrorMessage("Lỗi: Không thể xóa trong db");
    }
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

  // --- 4. Stats ---
  const statistics = useMemo(() => {
    const total = todos.length;
    const done = todos.filter((t) => t.completed).length;
    return {
      total,
      done,
      active: total - done,
    };
  }, [todos]);

  // LỆNH RETURN PHẢI NẰM Ở ĐÂY (TRONG DẤU NGOẶC CỦA HÀM)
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