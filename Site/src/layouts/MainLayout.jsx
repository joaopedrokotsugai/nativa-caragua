
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollToTop from "./ScrollToTop";

function MainLayout() {
  return (
    <div className="flex min-h-screen w-full min-w-0 flex-col">
      <ScrollToTop />

      <Header />

      <main className="w-full min-w-0 flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
