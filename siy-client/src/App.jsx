import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';

import Layout from './layouts/Layout';
import ArticlePage from './pages/LandingPages/ArticlePage';
import HomePage from './pages/LandingPages/HomePage';
import AboutPage from './pages/LandingPages/AboutPage';
import ArticleListPage from './pages/LandingPages/ArticleListPage';

import AuthLayout from './layouts/AuthLayout';
import SignUpPage from './pages/AuthPages/SignUpPage';
import SignInPage from './pages/AuthPages/SignInPage';

import NotFoundPage from './pages/NotFoundPage';

import DashLayout from './layouts/DashLayout';
import DashboardPage from './pages/DashboardPages/DashboardPage';
import ReportsPage from './pages/DashboardPages/ReportsPage';
import UsersPage from './pages/DashboardPages/UsersPage';
import DashArticleListPage from './pages/DashboardPages/DashArticleListPage';

// ← Protects dashboard routes: redirects to signin if not logged in
const RequireAuth = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/auth/signin" replace />;
  return children;
};

// ← Blocks editors from the UsersPage: redirects to dashboard
const RequireAdmin = ({ children }) => {
  const type = localStorage.getItem('type');
  if (type !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
};

const routes = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFoundPage />,
    children: [
      { path: '', element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'articles', element: <ArticleListPage /> },
      { path: 'articles/:name', element: <ArticlePage /> },
    ],
  },
  {
    path: 'auth/',
    element: <AuthLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { path: 'signin', element: <SignInPage /> },
      { path: 'signup', element: <SignUpPage /> },
    ],
  },
  {
    path: 'dashboard/',
    element: <RequireAuth><DashLayout /></RequireAuth>,
    errorElement: <NotFoundPage />,
    children: [
      { path: '', element: <DashboardPage /> },
      { path: 'reports', element: <ReportsPage /> },
      {
        // ← Editors cannot access UsersPage
        path: 'users',
        element: <RequireAdmin><UsersPage /></RequireAdmin>,
      },
      {
        // ← New articles route
        path: 'articles',
        element: <DashArticleListPage />,
      },
    ],
  },
];

const router = createBrowserRouter(routes);

function App() {
  return <RouterProvider router={router} />;
}

export default App;