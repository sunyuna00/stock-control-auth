import { Button, Card, Form, Input } from 'antd';

import { useNavigate } from 'react-router-dom';

import './style.scss';

export const AuthPage = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem('token', 'user-token');

    navigate('/main', { replace: true });
  };

  return (
    <div className="auth">
      <Card
        title="Авторизация"
        className="auth__card"
      >
        <Form
          layout="vertical"
          onFinish={handleLogin}
        >
          <Form.Item
            label="Логин"
            name="login"
            rules={[
              {
                required: true,
                message: 'Введите логин',
              },
            ]}
          >
            <Input placeholder="Введите логин" />
          </Form.Item>

          <Form.Item
            label="Пароль"
            name="password"
            rules={[
              {
                required: true,
                message: 'Введите пароль',
              },
            ]}
          >
            <Input.Password placeholder="Введите пароль" />
          </Form.Item>

          <div className="auth__buttons">
            <Button
              type="primary"
              htmlType="submit"
            >
              Войти
            </Button>

            <Button
              onClick={() => navigate('/register')}
            >
              Регистрация
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};