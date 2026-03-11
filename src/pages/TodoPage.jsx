import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { List, Checkbox, Button, Empty, Spin, Space, Popconfirm, Typography } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useTodos } from "../context/TodoContext";
import { TodoForm } from "../components/TodoForm";
import { TodoToolbar } from "../components/TodoToolbar";

const { Text } = Typography;

export function TodoPage() {
  const { 
    todos, loading, searchKeyword, 
    handleToggleStatus, handleEditTodo, handleDeleteTodo 
  } = useTodos();
  
  const { pathname } = useLocation();

  const visibleTodos = useMemo(() => {
    let result = todos;

    if (pathname === "/active") result = result.filter(t => !t.completed);
    if (pathname === "/done") result = result.filter(t => t.completed);

    const keyword = searchKeyword.trim().toLowerCase();
    if (keyword) {
      result = result.filter(t => t.title.toLowerCase().includes(keyword));
    }

    return result;
  }, [todos, pathname, searchKeyword]);

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "50px 0" }}>
        <Spin size="large" tip="Đang tải dữ liệu..." />
      </div>
    );
  }

  return (
    <>
      <TodoForm />
      <TodoToolbar />

      <List
        locale={{ emptyText: <Empty description="Không có công việc nào!" /> }}
        bordered
        dataSource={visibleTodos}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button 
                key="edit"
                type="text" 
                icon={<EditOutlined />} 
                onClick={() => handleEditTodo(item.id)}
              >
                Sửa
              </Button>,
              <Popconfirm
                key="delete"
                title="Xóa công việc"
                description="Bạn có chắc chắn muốn xóa không?"
                onConfirm={() => handleDeleteTodo(item.id)}
                okText="Xóa ngay"
                cancelText="Hủy"
                okButtonProps={{ danger: true }}
              >
                <Button 
                  type="text" 
                  danger 
                  icon={<DeleteOutlined />}
                >
                  Xóa
                </Button>
              </Popconfirm>
            ]}
          >
            <Space>
              <Checkbox 
                checked={item.completed} 
                onChange={() => handleToggleStatus(item.id)} 
              />
              <Text 
                delete={item.completed} 
                type={item.completed ? "secondary" : "default"}
                style={{ fontSize: "16px" }}
              >
                {item.title}
              </Text>
            </Space>
          </List.Item>
        )}
      />
    </>
  );
}
