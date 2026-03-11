 //Trường hợp ko có useState thì nó sẽ ko biết khi nào render lại UI
import { useState } from "react";// lấy hàm useState từ thư viện React,mục đích là giúp bạn tạo state-> dữ liệ thay đổi và làm UI thay đổi theo 
import "./App.css";
//type(kiểu dữ liệu - data type): giúp xác định kiểu của các giá trị nằm bên trong biến
// type là luật toàn cục, dùng cho state, function, props, helper
type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

: is
//là union type
type Filter = "all" | "active" | "completed";


//đây là arrow function, nó trả về 1 con số 
// tạo id để ko trùng cho todo mới
//(): ở đây là danh sách tham số. ở đây rỗng nghĩa là ko nhận tham số
// Date.now(): lấy thời gian hiện tại 
//math.random()* thêm số ngẫu nhiên để tránh trùng
const createId = () => Date.now() + Math.floor(Math.random() * 1000);
// component chính. React sẽ gọi App() để lấy JSX
//Mỗi lần state đổi->React gọi lại App()=>tính lại các biến =? render lại jsx
export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);  //todos: dữ liệu hiện tại đang được lưu trong kho, setTodos : hàm cập nhật dữ liệu 
  //<Todo[]> là kiểu dữ liệu của state, ([] ): là giá trị khởi tạo,giá trị đổ vào mayl sdu
  const [text, setText] = useState("");// state chuỗi dùng để lưu nội dung user đang gõ vào ô " Add a task"; "" : khi mở app, ô input trống 
  const [filter, setFilter] = useState<Filter>("all");  // filter, điểu khiển tab đang xem 

  //editingId là địa chỉ(id) trỏ đến dòng cần sửa 
  // editingText: text tạm khi sửa
  //Mục đích ghi nhớ dòng nào đang dc chọn để sửa
 // Trong React:Cái gì ảnh hưởng đến UI → PHẢI nằm trong state
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");

  // ===== DERIVED DATA(Từ state): tính từ state, KHÔNG lưu vào state =====
//dữ liệu dùng cho tính toán
//todos.length là số phần tử trong mảng
// totalCount dùng để hiển thị tổng số todo
  const totalCount = todos.length;
  
  // UI: Hiển thị total +disable nút toggleAll nếu list trống
  // remainingCount: đếm todo chưa xong (dùng reduce)
  const remainingCount = todos.reduce(
    (acc, t) => acc + (t.completed ? 0 : 1),
    0
  );

  const completedCount = totalCount - remainingCount;

  const allCompleted = totalCount > 0 && remainingCount === 0;

  // visibleTodos: danh sách hiển thị theo filter
  const visibleTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true; // all
  });

  // ===== HELPERS =====
  const isEditing = (id: number) => editingId === id;
  //isEdting: kiểm tra todo này có đang edit ko 
  // stopEditting: reset edit mode
  const stopEditing = () => {
    setEditingId(null);
    setEditingText("");
  };

  // ===== CRUD ACTIONS =====

  // CREATE: Add
  const addTodo = () => {
    const title = text.trim();//làm sạch <=> title ở đây là biến, bỏ khoảng trắng đầu cuối,tránh tast rỗng khi ko có j 

    if (!title) return;// câu lệnh điều kiện , title ở đây là giá trị, !title = title rỗng hoặc ko hợp lệ
    //Nó đại diện cho một công việc mới và được dùng để thêm vào danh sách todos thông qua setTodos

    //newTodo là biến chứa 1 object todo mới được tạo ra từ dữ liệu người dùng nhập.
    // mục đích UI(nếu ở input chưa gõ j hay gõ dấu cách thì ko tạo task mới=> ko hineje t)
    // là gán giá trị cho biến newTodo. Bên trái: tên biến + kiểu; Bên phải: giá trị thực tế( bên phải là dữ liệu thật)
    const newTodo: Todo = { id: createId(), title, completed: false };
    // dấu : ở đây nghĩa là "Phải có kiểu là..."(hiểu như là phải đáp ứng điều kiện của kiểu đó)
    // dấu = là gán giá trị 
    // ADD = [newItem, ...oldItems]
    setTodos((prev) => [newTodo, ...prev]);//prev là tên biến mới, nhưng giá trị gán cho nó là dữ liệu cũ do React truyền vào dữ liệu cũ vào cho nó khi gọi hàm update
    //giá trị mới và các giá trị từ mảng cũ 
    setText("");
  };

  // UPDATE: toggle completed
  //toggle: là 1 hàm có chức năng dùng để đổi qua lại giữa 2 trạng thái(chỉ dc có 2 trạng thái)
  // (id: number) là tham số của hàm, id: tên biến nhận vào,: khai bóa kiểu và number là kiểu dữ liệu 
  const toggleTodo = (id: number) => {
    // ✅ FIX: nếu đang edit item này thì không toggle (tránh UX rối)
    if (editingId === id) return;// === là phép so sánh = nhau tuyệt đối(chỉ trả về true khi giá trị,kiểu dữ liệu giống nhau)
    //kiểm tra 2 id có trùng nhau ko ,return ko trả về giá trị gì , nó chỉ dùng để dừng hàm ngay lập tức 
    // UPDATE = map + điều kiện + spread
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      //Đoạn code này dùng để cập nhật danh sách todos bằng cách đảo trạng thái completed của todo được chọn
      //Nó ko trả về giá trị nào, mà chỉ cập nhật state để React render lại giao diện 
    );
  };

  //khai báo:
  //đây là 1 arrow function nhận vào 1 tham số id (lí do dùng id là vì nó thứ duy nhất ko trùng lặp nên có thể xác định dc mục nào cần xóa )
  const removeTodo = (id: number) => {

    setTodos((prev) => prev.filter((t) => t.id !== id));


    if (isEditing(id)) stopEditing();
  };

  // UPDATE: start edit title
  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditingText(todo.title);
  };

  // UPDATE: save edit title
  const saveEdit = () => {
    if (editingId === null) return;// Nếu ko có j đang đc sửa thì ko làm j cả, dừng hàm luôn

    const nextTitle = editingText.trim();

    // ✅ FIX: nếu sửa thành rỗng => xóa, và reuse removeTodo cho sạch code (không lặp filter)
    if (!nextTitle) {
      removeTodo(editingId);
      return;
    }

    setTodos((prev) =>
      prev.map((t) => (t.id === editingId ? { ...t, title: nextTitle } : t))
    );
    stopEditing();
  };// duyệt qua tất cả công việc,nếu gặp công việc đang sửa thì tạo c

  // BULK: toggle all: mục đích là đánh dấu hoặc bỏ đánh dấu tất cả
  const toggleAll = () => {
    const nextCompleted = !allCompleted;// nextCompleted là trạng thái completed mà bn muốn set cho toàn bộ todos sau khi bấm nút 
  //dấu "!" = đảo ngược !true -> false và ngược lại    
    setTodos((prev) => prev.map((t) => ({ ...t, completed: nextCompleted })));
  };//hàm cần cập nhật nên dùng setTodos, dùng map để tạo ra mảng mới

  // BULK: clear completed: xóa task đã hoàn thành
  const clearCompleted = () => {
    //!t.complete nghĩa là completed ===false
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  // ===== UI =====
  // trả về jsx
  return (
  

    <div className="app">  
    
      <h1>Todo App</h1>  

      {/* ADD, hiển thị 1 ô input để gõ task mới và 1 nút add để thêm task */}
      <div className="row">
        <input
          value={text}// lấy từ state text (useState)
          //gọi setText -> state đổi -> UI render lại -> input hiện thị đúng theo state
          // (e) = event=<> sự kiện; e.target.value=chữ đang nằm trong input 
          onChange={(e) => setText(e.target.value)}// mẹo nhớ: value + onchange,event gpx  
       // onKeyDown: bắt phim enter để add nhanh
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          placeholder="Add a task..."
        />
  
        <button onClick={addTodo} disabled={!text.trim()}> //dùng text để quyết định 
          Add
        </button>
      </div>

      {/* FILTER + BULK */}
      <div className="row spaceBetween">
        <div className="filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={filter === "active" ? "active" : ""}
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>

        <div className="bulk">
          <button onClick={toggleAll} disabled={totalCount === 0}>
            {allCompleted ? "Uncheck all" : "Check all"}
          </button>
          <button onClick={clearCompleted} disabled={completedCount === 0}>
            Clear completed
          </button>
        </div>
      </div>

      {/* STATS */}
      <p className="stats">
        Total: {totalCount} | Active: {remainingCount} | Done: {completedCount}
      </p>

      {/* LIST */}
      <div className="list">
         {visibleTodos.length === 0 ? (
          <p className="empty">
            {totalCount === 0 ? "No tasks yet." : "No tasks in this filter."}
          </p>
        ) : (
          visibleTodos.map((todo) => {
            const editing = isEditing(todo.id);

            return (
              <div
                key={todo.id}
                className={`item ${todo.completed ? "done" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  //checked control bởi state todo.completed 
                  // onChange gọi toogle, disable ={editing}L đang edit thì ko cho click checkbox
                  onChange={() => toggleTodo(todo.id)}
                  disabled={editing}
              
                />

                {!editing ? (
                  // VIEW MODE
                  <>
                    <span className="title" onClick={() => toggleTodo(todo.id)}>
                      {todo.title}
                    </span>

                    <div className="actions">
                      <button onClick={() => startEdit(todo)}>Edit</button>
                      <button
                        className="danger"
                        onClick={() => removeTodo(todo.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                ) : (
                  // EDIT MODE
                  <>
                    <input
                      className="edit"
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveEdit();
                        if (e.key === "Escape") stopEditing();
                      }}
                      autoFocus
                    />

                    <div className="actions">
                      <button onClick={saveEdit}>Save</button>
                      <button onClick={stopEditing}>Cancel</button>
                    </div>
                  </>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
