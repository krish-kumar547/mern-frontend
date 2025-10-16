import logo from './logo.svg';
import './App.css';
import Home from './componets/home';
import About from './componets/about';

import services from './componets/services';
import './new1.css';
import Layout from './componets/Layout';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Contact from './componets/contact';
import Layout1 from './componets/Layout1';
import Servicedetails from './componets/servicedetails';
import Buynow from './componets/buynow';
import AuthProvider from './AuthProvider';

import Login from './componets/login';
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/dashbord';
import Enquiries from './admin/Enquiries';
import Subscription from './admin/Subscription';
import Category from './admin/Category';
import Product from './admin/Product';
import Viewproduct from './admin/viewproduct';
import UpdateProduct from './admin/UpdateProduct';
import UserBlog from './componets/blog';   // user blog
import AdminBlog from './admin/Blog';      // admin blog
import Signup from "./componets/Signup";
import UserLogin from "./componets/UserLogin.js";
import Cartpage from './componets/CartPage.js';
import Checkout from'./componets/Checkout.js';
import { CartProvider } from './componets/CartContext.js';
import MyOrders from './componets/MyOrders.js';
import OrderDetails from './componets/OrderDetails.js';
import AdminOrders from './admin/AdminOrder.js';
import AdminOrderDetails from './admin/AdminOrderDetail.js';
import ChangePassword from './admin/ChangePassword';

// Routes
<Route path="/admin/change-password" element={<ChangePassword />} />




function App() {
  return (
    <BrowserRouter>
    <AuthProvider>
      <CartProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/" element={<Layout1 />}>
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              
              <Route path="blog" element={<UserBlog />} />

              <Route path="services" element={<services />} />
              <Route path="servicedetails/:id" element={<Servicedetails />} />
              <Route path="buynow/:id" element={<Buynow />} />
               <Route path="Signup" element={<Signup />} />
                <Route path="Userlogin" element={<UserLogin />} />
                 <Route path="Cartpage/:userId" element={<Cartpage />} />
                 <Route path="Checkout/:userId" element={<Checkout />} />
                  <Route path="MyOrders/:userId" element={<MyOrders />} />
          <Route path="/orderdetails/:orderId" element={<OrderDetails />} />  
              
            </Route>
           
        </Route>
  <Route path="login" element={<Login/>} />

{/* <Route path="dashboard" element={<AdminLayout />}></Route> */}
  <Route path="dashboard" element={<AdminLayout />}>
    <Route index element={<Dashboard/>} />
    <Route path="enquiries" element={<Enquiries/>}/>
    <Route path="subscription" element={<Subscription/>} />
      <Route path="category" element={<Category/>} />
      <Route path="product" element={<Product/>} />
      <Route path="viewproduct" element={<Viewproduct/>} />
      <Route path="updateproduct/:id" element={<UpdateProduct/>} />
      <Route path="blog" element={<AdminBlog />} />
       <Route path="AdminOrders" element={<AdminOrders />} />
        <Route path="AdminOrderDetails/:orderId" element={<AdminOrderDetails />} />
        

      <Route path="change-password" element={<ChangePassword />} />
  </Route>
        
      </Routes>
      </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
      export default App;


