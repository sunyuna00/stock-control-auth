import { Button, Card, Form, Input, message } from 'antd';

import { useNavigate } from 'react-router-dom';

import './style.scss';

export const RegisterPage = () => {
  const navigate = useNavigate();

  const handleRegister = () => {
    localStorage.setItem('token', 'user-token');

    message.success('Регистрация успешна');

    navigate('/main', { replace: true });
  };

  return (
    <div className="register">
      <Card
        title="Регистрация"
        className="register__card"
      >
        <Form
          layout="vertical"
          onFinish={handleRegister}
        >
          <Form.Item
            label="Имя"
            name="username"
            rules={[
              {
                required: true,
                message: 'Введите имя',
              },
            ]}
          >
            <Input placeholder="Введите имя" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              {
                required: true,
                message: 'Введите email',
              },
            ]}
          >
            <Input placeholder="Введите email" />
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

          <Form.Item
            label="Подтвердите пароль"
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              {
                required: true,
                message: 'Подтвердите пароль',
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (
                    !value ||
                    getFieldValue('password') === value
                  ) {
                    return Promise.resolve();
                  }

                  return Promise.reject(
                    new Error('Пароли не совпадают')
                  );
                },
              }),
            ]}
          >
            <Input.Password placeholder="Повторите пароль" />
          </Form.Item>

          <div className="register__buttons">
            <Button
              type="primary"
              htmlType="submit"
            >
              Зарегистрироваться
            </Button>

            <Button onClick={() => navigate('/auth')}>
              Назад
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};