import React from "react";
import { Navigate, RouteObject, useRoutes } from "react-router-dom";
import { AuthPage, LandingPage, RegisterPage } from "../pages";
import Main from "../pages/main";
import BasePage from "../pages/base-page";

const getIsAuth = () => Boolean(localStorage.getItem('token'));

const allPaths = {
  landing: {
    path: '/',
    name: 'Landing',
  },

  auth: {
    path: 'auth',
    name: 'Авторизация',
  },

  register: {
    path: 'register',
    name: 'Регистрация',
  },

  root: {
    path: 'main',
    name: 'Главная',
  },

  catalog: {
    path: 'catalog',
    name: 'Каталог',
  },

  catalogId: {
    path: ':catalogId',
    name: 'ID каталога',
  },
};

const routes: RouteObject[] = [
  {
    path: allPaths.landing.path,

    element: getIsAuth() ? (
      <Navigate
        to={allPaths.root.path}
        replace
      />
    ) : (
      <LandingPage />
    ),
  },

  {
    path: allPaths.auth.path,

    element: getIsAuth() ? (
      <Navigate
        to={allPaths.root.path}
        replace
      />
    ) : (
      <AuthPage />
    ),
  },

  {
    path: allPaths.register.path,

    element: getIsAuth() ? (
      <Navigate
        to={allPaths.root.path}
        replace
      />
    ) : (
      <RegisterPage />
    ),
  },

  {
    path: allPaths.root.path,

    element: getIsAuth() ? (
      <BasePage />
    ) : (
      <Navigate
        to={allPaths.landing.path}
        replace
      />
    ),

    children: [
      {
        index: true,
        element: <Main />,
      },
    ],
  },

  {
    path: '*',

    element: (
      <Navigate
        to={
          getIsAuth()
            ? allPaths.root.path
            : allPaths.landing.path
        }
        replace
      />
    ),
  },
];

export const AppRouter = React.memo(() =>
  useRoutes(routes)
);