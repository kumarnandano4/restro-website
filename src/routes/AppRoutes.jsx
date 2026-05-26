import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "../pages/Home";
import Menu from "../pages/Menu";
import Cart from "../pages/Cart";
import Offers from "../pages/Offers";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import CreateAccount from "../pages/CreateAccount";
import RetroSpecial from "../pages/RetroSpecial"
import Checkout from "../pages/Checkout";

const AppRoutes = () => {

  return (

    <BrowserRouter>

      <Routes>
        <Route
path="/create-account"
element={<CreateAccount />}
/>

        <Route path="/login" element={<Login />} />

<Route path="/checkout" element={<Checkout />} />

        <Route
        path="/"
        element={<Home />}
        />
        <Route
        path="/retrospecial"
        element={<RetroSpecial/>}
        />
        <Route
        path="/about"
        element={<About />}
        />

        <Route
        path="/menu"
        element={<Menu />}
        />

        <Route
        path="/cart"
        element={<Cart />}
        />
        <Route
        path="/offers"
        element={<Offers/>}
        />
        <Route
        path="/contact"
        element={<Contact/>}
        />

      </Routes>

    </BrowserRouter>

  );

};

export default AppRoutes;