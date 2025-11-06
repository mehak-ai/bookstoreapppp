import { Container } from "react-bootstrap";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Footer from "./Components/footer";
import Header from "./Components/header";
import HomePage from "./screens/HomePage";
import BookDetails from "./screens/BookDetails";
import CartScreen from "./screens/CartScreen";
import LoginPage from "./screens/LoginPage";
import RegisterScreen from "./screens/RegisterScreen";
import ProfileScreen from "./screens/ProfileScreen";
import ShippingScreen from "./screens/ShippingScreen";
import PaymentScreen from "./screens/PaymentScreen";
import PlaceOrderScreen from "./screens/PlaceOrderScreen";
import OrderScreen from "./screens/OrderScreen";

function App() {
  return (
    <Router>
      <Header />
      <main className="my-3">
        <Container>
          <Routes>
            <Route path="/" Component={HomePage} exact />
            <Route path="/login" Component={LoginPage}  />
            <Route path="/payment" Component={PaymentScreen} />
            <Route path="/shipping" Component={ShippingScreen} />
            <Route path="/placeorder" Component={PlaceOrderScreen} />
            <Route path="/order/:id" Component={OrderScreen} />
            <Route path="/register" Component={RegisterScreen}  />
            <Route path="/profile" Component={ProfileScreen}  />
            <Route path="/books/:id" Component={BookDetails}  />
            <Route path="/cart" Component={CartScreen}  />
            <Route path="/cart/:id" Component={CartScreen}  />
          </Routes>
        </Container>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
