import { Outlet } from "react-router-dom";
import Navbar from "../../component/navbar/Navbar";
import Footer from "../../component/Footer/Footer.jsx";
import { Toaster } from "react-hot-toast";

export default function Layout() {
  return (
    <>
    <Toaster position="top-right" />
      <Navbar />
      <Outlet />
      <Footer/>
    </>
      
  );
}
