import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const RootLayout = () => {
  return (
    <div className="h-screen ">
      <Navbar />
      <main className="h-full mt-4 border-black">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default RootLayout;
