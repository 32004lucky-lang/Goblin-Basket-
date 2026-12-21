import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/protectedRote";
import PublicRoute from "./components/publicRoute";
import Navbar from "./components/navbar";
import { useAppData } from "./context/AppContext";

const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const SelectRole = lazy(() => import("./pages/SelectRole"));
const Account = lazy(() => import("./pages/Account"));
const Restaurant = lazy(() => import("./pages/Restaurant"));
const RestaurantPage = lazy(() => import("./pages/RestaurantPage"));
const Cart = lazy(() => import("./pages/Cart"));
const AddAddressPage = lazy(() => import("./pages/Address"));
const Checkout = lazy(() => import("./pages/Checkout"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const OrderSuccess = lazy(() => import("./pages/OrderSuccess"));
const Orders = lazy(() => import("./pages/Orders"));
const OrderPage = lazy(() => import("./pages/OrderPage"));
const RiderDashboard = lazy(() => import("./pages/RiderDashboard"));
const Admin = lazy(() => import("./pages/Admin"));

const PageLoader = () => (
  <h1 className="text-2xl font-bold font-heading text-[#2E6327] text-center mt-56">
    Loading...
  </h1>
);

const App = () => {
  const { user, loading } = useAppData();

  if (loading) {
    return <PageLoader />;
  }

  if (user && user.role === "seller") {
    return (
      <Suspense fallback={<PageLoader />}>
        <Restaurant />
      </Suspense>
    );
  }
  if (user && user.role === "rider") {
    return (
      <Suspense fallback={<PageLoader />}>
        <RiderDashboard />
      </Suspense>
    );
  }

  if (user && user.role === "admin") {
    return (
      <Suspense fallback={<PageLoader />}>
        <Admin />
      </Suspense>
    );
  }
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route element={<PublicRoute />}>
              <Route path="/login" element={<Login />} />
            </Route>
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<Home />} />
              <Route
                path="/paymentsuccess/:paymentId"
                element={<PaymentSuccess />}
              />
              <Route path="/orders" element={<Orders />} />
              <Route path="/order/:id" element={<OrderPage />} />
              <Route path="/ordersuccess" element={<OrderSuccess />} />
              <Route path="/address" element={<AddAddressPage />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/restaurant/:id" element={<RestaurantPage />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/select-role" element={<SelectRole />} />
              <Route path="/account" element={<Account />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
};

export default App;
