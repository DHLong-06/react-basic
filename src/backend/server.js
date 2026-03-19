import express from 'express';
import pg from 'pg';
import cors from 'cors';

const { Pool } = pg; // Trích xuất Pool từ thư viện pg
const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: 'admin',
  host: 'localhost',
  database: 'todo_db',
  password: '123',
  port: 5432,
});

// Khởi tạo bảng nếu chưa có
const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS todos (
        id UUID PRIMARY KEY,
        title TEXT NOT NULL,
        completed BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Database đã sẵn sàng!");
  } catch (err) {
    console.error("❌ Lỗi khởi tạo DB:", err.message);
  }
};
initDB();

// Lấy danh sách (Read)
app.get('/api/todos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM todos ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Đồng bộ danh sách (Sync)
app.post('/api/todos/sync', async (req, res) => {
  const { todos } = req.body;
  try {
    await pool.query('BEGIN');
    await pool.query('DELETE FROM todos');
    for (let t of todos) {
      await pool.query(
        'INSERT INTO todos (id, title, completed) VALUES ($1, $2, $3)',
        [t.id, t.title, t.completed]
      );
    }
    await pool.query('COMMIT');
    res.json({ success: true });
  } catch (e) {
    await pool.query('ROLLBACK');
    res.status(500).send(e.message);
  }
});

app.listen(5000, () => {
  console.log("🚀 Backend đang chạy tại http://localhost:5000");
});


app.delete('/api/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // Lệnh này sẽ xóa trực tiếp trong folder postgres_data của bạn
    await pool.query('DELETE FROM todos WHERE id = $1', [id]); 
    res.status(200).json({ message: "Xóa thành công!" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi Server");
  }
});