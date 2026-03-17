import { createBrowserRouter } from 'react-router';
import Login from './login/Login';
import Register from './login/Register';
import Principal from './principal/Principal';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Login,
  },
  {
    path: '/register',
    Component: Register,
  },
  {
    path: '/home',
    Component: Principal,
  },
]);