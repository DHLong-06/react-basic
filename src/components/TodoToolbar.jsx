import { Input, Button, Space } from "antd";
import { SearchOutlined, DeleteOutlined } from "@ant-design/icons";
import { useTodos } from "../context/TodoContext";

export function TodoToolbar() {
  const { searchKeyword, setSearchKeyword, handleClearDone } = useTodos();

  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
      <Input
        placeholder="Tìm kiếm nhanh công việc..."
        prefix={<SearchOutlined />}
        value={searchKeyword}
        onChange={(e) => setSearchKeyword(e.target.value)}
        style={{ flex: 1, minWidth: "250px" }}
      />
      <Button 
        danger 
        icon={<DeleteOutlined />} 
        onClick={handleClearDone}
      >
        Dọn dẹp các việc đã xong
      </Button>
    </div>
  );
}
