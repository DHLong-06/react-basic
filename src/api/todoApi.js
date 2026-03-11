const STORAGE_KEY = "todo-app-full-beginner-v1";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const seedTodos = [
  { id: "1", title: "Học useState", completed: false },
  { id: "2", title: "Hiểu map / filter / find", completed: true },
  { id: "3", title: "Làm Todo CRUD", completed: false },
];

export const api = {
  async getTodos() {
    await wait(500);
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTodos));
    return seedTodos;
  },

  async saveTodos(todos) {
    await wait(200);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    return true;
  },
};
//logic gọi dữ liệu