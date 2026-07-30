// import LoginScreen from "./screens/LoginScreen";
// import Signupscreen from "./screens/SignupScreen";

import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import AdminScreen from "./pages/admin/AdminLayout";
import LoginScreen from "./pages/auth/LoginPage";
import Signupscreen from "./pages/auth/SignupPage";

import NavbarComponent from "./components/NavbarComponent.";
import useAuth from "./hooks/useAuth";
import AuthorsPage from "./pages/admin/AuthorsPage";
import DashBoardPage from "./pages/admin/DashboardPage";
import UsersPage from "./pages/admin/UsersPage";
import CategoriesPage from "./pages/admin/CategoriesPage";

import AdminBooksPage from "./pages/admin/BooksPage";
import UserScreen from "./pages/user/UserScreen";

import UserBooksPage from "./pages/user/BooksPage";

function App() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  function handleLogout() {
    logout();
    navigate("/");
  }
  return (
    <div className="vh-100 d-flex flex-column">
      <NavbarComponent logout={handleLogout} />
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/signup" element={<Signupscreen />} />
        <Route path="/admin/*" element={<AdminScreen />}>
          {/* Deafult route */}
          <Route index element={<Navigate to="dashboard" replace />} />

          {/* Children routes */}
          <Route path="dashboard" element={<DashBoardPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="authors" element={<AuthorsPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="books" element={<AdminBooksPage />} />
        </Route>
        <Route path="/user/*" element={<UserScreen />}>
          {/* Deafult route */}
          <Route index element={<Navigate to="dashboard" replace />} />

          {/* Children routes */}
          <Route path="dashboard" element={<DashBoardPage />} />
          <Route path="books" element={<UserBooksPage />} />
          <Route path="explore" element={<UserBooksPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
