import { useState } from "react";
import { Form, Input, Button, Card, Typography } from "antd";
import "./App.css";

const { Title, Text } = Typography;
const { TextArea } = Input;

function App() {
  // Состояние для хранения отправленных данных
  const [submittedData, setSubmittedData] = useState(null);

  // Состояние для управления полями формы
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // ��ункция для обновления состояния полей при вводе
  const handleInputChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  // Функция для обработки отправки формы
  const handleSubmit = () => {
    if (formData.name && formData.description) {
      setSubmittedData({
        name: formData.name,
        description: formData.description,
      });
      // Очищаем форму после отправки
      setFormData({ name: "", description: "" });
    }
  };

  return (
    <div className="app-container">
      <Title level={2}>User Information Form</Title>

      {/* Форма для ввода данных */}
      <Form layout="vertical" style={{ maxWidth: 600 }}>
        <Form.Item label="Name" required>
          <Input
            placeholder="Enter your name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
          />
        </Form.Item>

        <Form.Item label="Description" required>
          <TextArea
            placeholder="Enter description"
            rows={4}
            value={formData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            onClick={handleSubmit}
            disabled={!formData.name || !formData.description}
          >
            Submit
          </Button>
        </Form.Item>
      </Form>

      {/* Карточка для отображения отправленных данных */}
      {submittedData && (
        <Card
          title="Submitted Information"
          style={{ maxWidth: 600, marginTop: 24 }}
        >
          <div>
            <Text strong>Name: </Text>
            <Text>{submittedData.name}</Text>
          </div>
          <div style={{ marginTop: 12 }}>
            <Text strong>Description: </Text>
            <Text>{submittedData.description}</Text>
          </div>
        </Card>
      )}
    </div>
  );
}

export default App;
