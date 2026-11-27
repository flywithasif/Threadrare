import ThreadrareWishlistPage from "./pages/Wishlist";
import ThreadrareTestimonialsPage from "./pages/footer/Testimonials";
import PressPage from "./pages/footer/Press";
import Careers from "./pages/Careers";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import ContactSupport from "./pages/footer/ContactSupport";
import FAQ from "./pages/footer/FAQ";
import ShoppingGuide from "./pages/footer/ShoppingGuide";
import CancellationReturn from "./pages/footer/CancellationReturn";
import TermsConditions from "./pages/footer/TermsConditions";
import ShippingDelivery from "./pages/footer/ShippingDelivery";
import ReturnRefund from "./pages/footer/ReturnRefund";
import PaymentSecurity from "./pages/footer/PaymentSecurity";
import PrivacyPolicy from "./pages/footer/PrivacyPolicy";
import OrderCancellation from "./pages/footer/OrderCancellation";
import GrievanceRedressal from "./pages/footer/GrievanceRedressal";
import CreateTicket from "./pages/footer/CreateTicket";
import OrderTracking from "./pages/footer/OrderTracking";
import StoreLocator from "./pages/footer/StoreLocator";
import Developer from "./pages/footer/Developer";
import Authenticity from "./pages/footer/Authenticity";
import Press from "./pages/footer/Press";
import CSRCommunity from "./pages/footer/CSRCommunity";
import Sustainability from "./pages/footer/Sustainability";
import ResponsibleDisclosure from "./pages/footer/ResponsibleDisclosure";
import OfferZone from "./pages/footer/OfferZone";
import Sitemap from "./pages/footer/Sitemap";
import Journal from "./pages/footer/Journal";
import Shop from "./pages/Shop";
import Login from "./pages/account/Login";
import Register from "./pages/account/Register";
import ForgotPassword from "./pages/account/ForgotPassword";
import ProtectedRoute from "./components/account/ProtectedRoute";
import AccountDashboard from "./pages/account/AccountDashboard";
import MyOrders from "./pages/account/MyOrders";
import TrackOrder from "./pages/account/TrackOrder";
import EditProfile from "./pages/account/EditProfile";
import MyAddresses from "./pages/account/MyAddresses";
import MyWishlist from "./pages/account/MyWishlist";
import ShoppingBagPage from "./pages/account/ShoppingBag";
import RaiseTicket from "./pages/account/RaiseTicket";
import AccountSecurity from "./pages/account/AccountSecurity";

import MenTshirts from "./pages/MenTshirts";
import WomenTshirts from "./pages/WomenTshirts";
import PrintedTshirts from "./pages/PrintedTshirts";
import NewArrivals from "./pages/NewArrivals";
import Trending from "./pages/Trending";
import CustomPrinted from "./pages/CustomPrinted";
import BulkPrinted from "./pages/BulkPrinted";

function ComingSoon({ title }) {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 text-xs tracking-[0.35em]">THREADRARE</p>
      <h1 className="text-4xl font-semibold sm:text-6xl">{title}</h1>
      <p className="mt-4 text-neutral-500">Coming soon.</p>
    </main>
  );
}

export default function App() {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState(0);

  const categoryProps = {
    wishlist,
    setWishlist,
    setCart,
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar wishlistCount={wishlist.length} cartCount={cart} />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              wishlist={wishlist}
              setWishlist={setWishlist}
              cart={cart}
              setCart={setCart}
            />
          }
        />

        <Route
          path="/shop"
          element={
            <Shop
              wishlist={wishlist}
              setWishlist={setWishlist}
              setCart={setCart}
            />
          }
        />

        <Route
          path="/collections/men"
          element={<MenTshirts {...categoryProps} />}
        />

        <Route
          path="/collections/women"
          element={<WomenTshirts {...categoryProps} />}
        />

        <Route
          path="/collections/printed"
          element={<PrintedTshirts {...categoryProps} />}
        />

        <Route
          path="/collections/new-arrivals"
          element={<NewArrivals {...categoryProps} />}
        />

        <Route
          path="/collections/trending"
          element={<Trending {...categoryProps} />}
        />

        <Route
          path="/collections/custom-printed"
          element={<CustomPrinted {...categoryProps} />}
        />

        <Route
          path="/collections/bulk-printed"
          element={<BulkPrinted {...categoryProps} />}
        />

        <Route path="/collections" element={<ComingSoon title="Collections" />} />
        <Route path="/product/:slug" element={<ProductDetails wishlist={wishlist} setWishlist={setWishlist} setCart={setCart} />} />
        <Route path="/cart" element={<ComingSoon title="Shopping Bag" />} />
        <Route path="/wishlist" element={<ThreadrareWishlistPage wishlist={wishlist} setWishlist={setWishlist} setCart={setCart} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/checkout" element={<ComingSoon title="Checkout" />} />
        <Route path="/about" element={<About />} />
              <Route path="/contact" element={<ContactSupport />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/shopping-guide" element={<ShoppingGuide />} />
        <Route path="/policies/cancellation-returns" element={<CancellationReturn />} />
        <Route path="/policies/terms" element={<TermsConditions />} />
        <Route path="/policies/shipping" element={<ShippingDelivery />} />
        <Route path="/policies/refund" element={<ReturnRefund />} />
        <Route path="/policies/payment-security" element={<PaymentSecurity />} />
        <Route path="/policies/privacy" element={<PrivacyPolicy />} />
        <Route path="/policies/order-cancellation" element={<OrderCancellation />} />
        <Route path="/policies/grievance-redressal" element={<GrievanceRedressal />} />
        <Route path="/create-ticket" element={<CreateTicket />} />
        <Route path="/track-order" element={<OrderTracking />} />
        <Route path="/store-locator" element={<StoreLocator />} />
        <Route path="/developer" element={<Developer />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/authenticity" element={<Authenticity />} />
        <Route path="/press" element={<Press />} />
        
        <Route path="/csr-community" element={<CSRCommunity />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/responsible-disclosure" element={<ResponsibleDisclosure />} />
        <Route path="/offer-zone" element={<OfferZone />} />
        <Route path="/sitemap" element={<Sitemap />} />
        <Route path="/journal" element={<Journal />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/account" element={<AccountDashboard />} />
          <Route path="/account/orders" element={<MyOrders />} />
          <Route path="/account/track-order" element={<TrackOrder />} />
          <Route path="/account/profile" element={<EditProfile />} />
          <Route path="/account/addresses" element={<MyAddresses />} />
          <Route path="/account/wishlist" element={<MyWishlist />} />
          <Route path="/account/bag" element={<ShoppingBagPage />} />
          <Route path="/account/tickets" element={<RaiseTicket />} />
          <Route path="/account/security" element={<AccountSecurity />} />
        </Route>
            <Route path="/careers" element={<Careers />} />
            <Route path="/authenticity" element={<Authenticity />} />
            <Route path="/press" element={<PressPage />} />
            <Route path="/testimonials" element={<ThreadrareTestimonialsPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}













