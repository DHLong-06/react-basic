import { Row, Col, Card, Statistic } from "antd";
import { CheckCircleOutlined, ClockCircleOutlined, UnorderedListOutlined } from "@ant-design/icons";
import { useTodos } from "../context/TodoContext";

export function StatsPage() {
  const { statistics } = useTodos();

  return (
    <div style={{ padding: 24 }}>
      <Row gutter={[24, 24]}>
        <Col span={8}>
          <Card bordered={false} style={{ background: "#e6f7ff" }}>
            <Statistic
              title="Tổng số việc"
              value={statistics.total}
              prefix={<UnorderedListOutlined />}
              valueStyle={{ color: "#1890ff" }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false} style={{ background: "#fff7e6" }}>
            <Statistic
              title="Đang thực hiện"
              value={statistics.active}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: "#faad14" }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false} style={{ background: "#f6ffed" }}>
            <Statistic
              title="Đã hoàn thành"
              value={statistics.done}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: "#52c41a" }}
            />
          </Card>
        </Col>
      </Row>
      
      <Card title="Phân tích hiệu suất" style={{ marginTop: 24 }}>
        <Statistic
          title="Tỷ lệ hoàn thành"
          value={statistics.total > 0 ? (statistics.done / statistics.total) * 100 : 0}
          precision={1}
          suffix="%"
        />
      </Card>
    </div>
  );
}
