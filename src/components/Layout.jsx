import { NavLink, useLocation } from "react-router-dom";
import { Layout, Menu, Typography, Badge, Space } from "antd";
import { useTodos } from "../context/TodoContext";

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

export function AppLayout({ children }) {
  const { isSaving, statistics } = useTodos();
  const location = useLocation();

  // Tạo menu điều hướng kiểu Ant Design
  const menuItems = [
    { key: "/", label: <NavLink to="/">Tất cả</NavLink> },
    { key: "/active", label: <NavLink to="/active">Đang làm</NavLink> },
    { key: "/done", label: <NavLink to="/done">Đã xong</NavLink> },
    { key: "/stats", label: <NavLink to="/stats">Thống kê</NavLink> },
  ];

  return (
    <Layout style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Header style={{ display: "flex", alignItems: "center", background: "#001529", padding: "0 20px" }}>
        <Title level={3} style={{ color: "white", margin: 0, marginRight: "auto" }}>
          Todo - React Basic
        </Title>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{ flex: 1, minWidth: 0, justifyContent: "flex-end" }}
        />
      </Header>

      <Content style={{ padding: "40px 20px", maxWidth: 800, margin: "0 auto", width: "100%" }}>
        <div style={{ marginBottom: 24 }}>
          <Space direction="vertical" size={2}>
            <Title level={2}>Danh sách công việc</Title>
            <Text type="secondary">Giải pháp quản lý công việc chuyên nghiệp bằng React.</Text>
          </Space>
        </div>

        <div style={{ marginBottom: 24, padding: 16, background: "white", borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <Space size="large">
            <Badge count={statistics.total} showZero color="blue">
              <Text strong>Tổng cộng</Text>
            </Badge>
            <Badge count={statistics.active} showZero color="orange">
              <Text strong>Đang làm</Text>
            </Badge>
            <Badge count={statistics.done} showZero color="green">
              <Text strong>Đã xong</Text>
            </Badge>
            <Text type={isSaving ? "warning" : "success"}>
              {isSaving ? "● Đang lưu..." : "● Đã lưu"}
            </Text>
          </Space>
        </div>

        <div style={{ background: "white", padding: 24, borderRadius: 8, minHeight: 400, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          {children}
        </div>
      </Content>

      <Footer style={{ textAlign: "center", color: "#999" }}>
        Todo App ©2024 - Học React Basic cùng Ant Design
      </Footer>
    </Layout>
  );
}
