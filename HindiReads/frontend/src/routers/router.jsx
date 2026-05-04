import {createBrowserRouter} from "react-router-dom";
import App from "../App";
import Home from "../pages/home/Home";
import Login from "../components/Login";
import Register from "../components/Register";
import CartPage from "../pages/books/CartPage";
import WishlistPage from "../pages/books/WishlistPage";
import CheckoutPage from "../pages/books/CheckoutPage";
import SingleBook from "../pages/books/SingleBook";
import PrivateRoute from "./PrivateRoute";
import OrderPage from "../pages/books/OrderPage";
import AdminRoute from "./AdminRoute";
import AdminLogin from "../components/AdminLogin";
import DashboardLayout from "../pages/dashboard/DashboardLayout";
import Dashboard from "../pages/dashboard/Dashboard";
import ManageBooks from "../pages/dashboard/manageBooks/ManageBooks";
import AddBook from "../pages/dashboard/addBook/AddBook";
import UpdateBook from "../pages/dashboard/EditBook/UpdateBook";
import UserDashboard from "../pages/dashboard/users/UserDashboard";
import AdminUsers from "../pages/dashboard/users/AdminUsers";
import Subscribers from "../pages/dashboard/users/Subscribers";
import Services from "../pages/Services";
import Contact from "../pages/Contact";
import Privacy from "../pages/Privacy";
import Terms from "../pages/Terms";
import AllBooks from "../pages/books/AllBooks";
import NewsPage from "../pages/home/News";
import SingleNews from "../pages/home/SingleNews";
import About from "../pages/About";

const router = createBrowserRouter([
    {
      path: "/",
      element: <App/>,
      children: [
{
            path: "/",
            element: <Home/>,
        },
{
            path: "/books",
            element: <AllBooks/>,
        },
{
            path: "/news",
            element: <NewsPage/>,
        },
        {
            path: "/news/:id",
            element: <SingleNews/>,
        },
        {
            path: "/orders",
            element: <PrivateRoute><OrderPage/></PrivateRoute>
        },
        {
            path: "/about",
            element: <About />
        },
        {
          path: "/services",
          element: <Services />
        },
        {
          path: "/contact",
          element: <Contact />
        },
        {
          path: "/privacy",
          element: <Privacy />
        },
        {
          path: "/terms",
          element: <Terms />
        },
        {
          path: "/login",
          element: <Login/>
        },
        {
          path: "/register",
          element: <Register/>
        },
{
          path: "/cart",
          element: <PrivateRoute><CartPage/></PrivateRoute>
        },
        {
          path: "/wishlist",
          element: <PrivateRoute><WishlistPage/></PrivateRoute>
        },
        {
          path: "/checkout",
          element: <PrivateRoute><CheckoutPage/></PrivateRoute>
        },
        {
          path: "/books/:id",
          element: <SingleBook/>
        },
        {
          path: "/user-dashboard",
          element: <PrivateRoute><UserDashboard/></PrivateRoute>
        }
        
      ]
    },
    {
      path: "/admin",
      element: <AdminLogin/>
    },
    {
      path: "/dashboard",
      element: <AdminRoute>
        <DashboardLayout/>
      </AdminRoute>,
      children:[
        {
          path: "",
          element: <AdminRoute><Dashboard/></AdminRoute>
        },
        {
          path: "add-new-book",
          element: <AdminRoute>
            <AddBook/>
          </AdminRoute>
        },
        {
          path: "edit-book/:id",
          element: <AdminRoute>
            <UpdateBook/>
          </AdminRoute>
        },
        {
          path: "manage-books",
          element: <AdminRoute>
            <ManageBooks/>
          </AdminRoute>
        },
{
          path: "users",
          element: <AdminRoute>
            <AdminUsers/>
          </AdminRoute>
        },
        {
          path: "subscribers",
          element: <AdminRoute>
            <Subscribers/>
          </AdminRoute>
        }
      ]
    }
  ]);

  export default router;
