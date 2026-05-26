import { Button, Card } from 'antd';

import {
  DatabaseOutlined,
  SearchOutlined,
  AppstoreOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';

import { useNavigate } from 'react-router-dom';

import './style.scss';

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <header className="landing__header">
        <div className="landing__logo">
          Stock Control
        </div>

        <nav className="landing__nav">
          <Button onClick={() => navigate('/auth')}>
            Войти
          </Button>

          <Button
            type="primary"
            onClick={() => navigate('/register')}
          >
            Регистрация
          </Button>
        </nav>
      </header>

      <section className="landing__hero">
        <div className="landing__content">
          <span className="landing__badge">
            Автоматизация склада
          </span>

          <h1>
            Современная система
            <br />
            складского учета
          </h1>

          <p>
            Управляйте товарами, контролируйте
            остатки, сортируйте категории и
            автоматизируйте складские процессы
            в одном приложении.
          </p>

          <div className="landing__buttons">
            <Button
              type="primary"
              size="large"
              onClick={() => navigate('/register')}
            >
              Начать работу
            </Button>

            <Button
              size="large"
              onClick={() => navigate('/auth')}
            >
              Войти
            </Button>
          </div>
        </div>

        <div className="landing__image">
          <img
            src="../public/assets/warehouse.png"
            alt="warehouse"
          />
        </div>
      </section>

      <section
        className="landing__features"
        id="features"
      >
        <h2>Возможности системы</h2>

        <div className="landing__cards">
          <Card className="feature-card">
            <DatabaseOutlined />

            <h3>Учет товаров</h3>

            <p>
              Добавление, редактирование и
              удаление товаров на складе.
            </p>
          </Card>

          <Card className="feature-card">
            <AppstoreOutlined />

            <h3>Категории</h3>

            <p>
              Иерархическая структура
              категорий и номенклатуры.
            </p>
          </Card>

          <Card className="feature-card">
            <SearchOutlined />

            <h3>Поиск и сортировка</h3>

            <p>
              Быстрый поиск товаров и
              сортировка по цене.
            </p>
          </Card>

          <Card className="feature-card">
            <SafetyCertificateOutlined />

            <h3>Безопасность</h3>

            <p>
              Авторизация пользователей
              и защита данных.
            </p>
          </Card>
        </div>
      </section>

      <section className="landing__about">
        <div className="landing__about-image">
          <img
            src="../public/assets/landing_about.png"
            alt="dashboard"
          />
        </div>

        <div className="landing__about-content">
          <h2>
            Контроль склада
            в реальном времени
          </h2>

          <p>
            Система помогает отслеживать
            остатки, контролировать количество
            товаров и быстро находить
            нужные позиции.
          </p>

          <p>
            Поддерживается импорт JSON-файлов,
            управление категориями и удобный
            современный интерфейс.
          </p>

          <Button
            type="primary"
            size="large"
            onClick={() => navigate('/register')}
          >
            Попробовать сейчас
          </Button>
        </div>
      </section>

      <footer className="landing__footer">
        <h3>Stock Control</h3>

        <p>
          Система автоматизации
          складского учета © 2026
        </p>
      </footer>
    </div>
  );
};