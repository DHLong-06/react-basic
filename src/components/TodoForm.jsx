import { Input, Button, Alert, Space } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useTodos } from "../context/TodoContext";

export function TodoForm() {
  const { textInput, setTextInput, handleAddTodo, errorMessage } = useTodos();

  return (
    <div style={{ marginBottom: 24 }}>
      <Space.Compact style={{ width: "100%" }}>
        <Input
          size="large"
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
          placeholder="Nhập nội dung công việc mới..."
          prefix={<PlusOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
        />
        <Button 
          type="primary" 
          size="large" 
          onClick={handleAddTodo}
        >
          Thêm việc
        </Button>
      </Space.Compact>

      {errorMessage && (
        <Alert 
          message={errorMessage} 
          type="error" 
          showIcon 
          closable 
          style={{ marginTop: 12 }} 
        />
      )}
    </div>
  );
}
