import { Outlet } from "react-router";
import Navbar from "../Navbar/Navbar";
import style from "./Layout.module.css";
import Footer from "../Footer/Footer";

export default function Layout() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className=" mt-20 flex-1">
          <Outlet></Outlet>
        </div>
        <Footer />
      </div>
    </>
  );
}
