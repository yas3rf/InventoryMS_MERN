import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router";
import Root from "./uitls/Root.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Categories from "./components/Categories.jsx";
import Suppliers from "./components/Suppliers.jsx";
import Products from "./components/Products.jsx";
import Users from "./components/Users.jsx";
import Logout from "./uitls/Logout.jsx";
import Profile from "./components/Profile.jsx";
import UserDash from "./pages/UserDash.jsx";
import UserProducts from "./components/UserProducts.jsx";
import Orders from "./components/Orders.jsx";
import UserOrders from "./components/UserOrders.jsx";
import Dash from "./components/Dash.jsx";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Root />} />
        <Route path="/admin-dashboard" element={<Dashboard />}>
          <Route index element={<Dash />} />
          <Route path="categories" element={<Categories />} />
          <Route path="products" element={<Products />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="orders" element={<Orders />} />
          <Route path="users" element={<Users />} />
          <Route path="profile" element={<Profile />} />
          <Route path="logout" element={<Logout />} />
        </Route>
        <Route path="/user-dashboard" element={<Dashboard />}>
          <Route index element={<UserProducts />} />
          <Route path="products" element={<UserProducts />} />
          <Route path="orders" element={<UserOrders />} />
          <Route path="profile" element={<Profile />} />
          <Route path="logout" element={<Logout />} />
        </Route>
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
