// Địa chỉ của Backend Node.js (Bạn sẽ chạy ở bước sau)
const BASE_URL = "http://localhost:5000/api/todos";

export const api = {
  // 1. Lấy dữ liệu từ Postgres (Thay cho localStorage.getItem)
  async getTodos() {
    try {
      const response = await fetch(BASE_URL);
      if (!response.ok) throw new Error("Lỗi mạng hoặc Server");
      return await response.json();
    } catch (error) {
      console.error("Không thể lấy dữ liệu từ Postgres:", error);
      return []; // Trả về mảng rỗng để App không bị crash
    }
  },

  // 2. Lưu toàn bộ danh sách vào Postgres (Thay cho localStorage.setItem)
  async saveTodos(todos) {
    try {
      const response = await fetch(`${BASE_URL}/sync`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ todos }),
      });
      
      if (!response.ok) throw new Error("Lỗi khi lưu dữ liệu");
      return true;
    } catch (error) {
      console.error("Lỗi đồng bộ Postgres:", error);
      return false;
    }
  },
  async deleteTodo(id) {
    const response=await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    });
  if(!response.ok){
    throw new Error("Không thể xóa dữ liệu trên Server!");

  }

},

}