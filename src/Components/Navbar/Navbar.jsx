import { Link, NavLink, useNavigate } from "react-router";
import style from "./Navbar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faTiktok,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";

const activeClass =
  "mx-1 md:mx-3 py-1 text-[14px] md:text-base text-green-600 font-bold border-b-2 border-b-green-600";
const inActiveClass =
  "mx-1 md:mx-3 py-1   text-[14px] md:text-base text-gray-700 font-normal hover:text-green-600 duration-200 transition-colors";

export default function Navbar() {
  const navigate = useNavigate();
  const { userLogin, setUserLogin } = useContext(AuthContext);
  const [openToggle, setOpenToggle] = useState(false);
  const [categories, setCategories] = useState([]);

  async function getAllCategories() {
    const response = await axios.get(
      `https://ecommerce.routemisr.com/api/v1/products`,
    );
    const uniqueCategories = [
      ...new Set(
        await response?.data?.data.map((product) => product.category.name),
      ),
    ];
    setCategories(uniqueCategories);
  }

  function handleLogout() {
    localStorage.removeItem("userToken");
    setUserLogin(null);
    navigate("/login");
  }

  useEffect(() => {
    getAllCategories();
  }, []);

  return (
    <>
      <nav className="bg-white shadow-sm static lg:fixed top-0 left-0 right-0 w-full z-50">
        <div className="container mx-auto flex flex-col lg:flex-row justify-between items-center py-3 px-4">
          <div className="flex flex-col lg:flex-row items-center gap-2">
            <a href="#" className="text-2xl font-extrabold text-green-600 mr-4">
              FreshCart
            </a>
            {userLogin && (
              <>
                <ul className="flex flex-wrap items-center justify-center">
                  <li>
                    <NavLink
                      className={({ isActive }) =>
                        isActive ? activeClass : inActiveClass
                      }
                      to={"/"}
                    >
                      Home
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      className={({ isActive }) =>
                        isActive ? activeClass : inActiveClass
                      }
                      to={"/cart"}
                    >
                      Cart
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      className={({ isActive }) =>
                        isActive ? activeClass : inActiveClass
                      }
                      to={"/products"}
                    >
                      Products
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      className={({ isActive }) =>
                        isActive ? activeClass : inActiveClass
                      }
                      to={"/brands"}
                    >
                      Brands
                    </NavLink>
                  </li>
                  <li
                    className="relative"
                    onClick={() => setOpenToggle(!openToggle)}
                  >
                    <Link
                      className={
                        "mx-2 py-1 text-[14px] md:text-base text-gray-700 font-normal hover:text-green-600 duration-200 transition-colors"
                      }
                    >
                      Categories
                    </Link>
                    <ul
                      className={
                        openToggle
                          ? "absolute max-w-50 w-100 bg-white p-5"
                          : "absolute max-w-50 w-100 bg-white p-5 hidden"
                      }
                    >
                      {categories.map((c) => (
                        <li
                          key={c}
                          className="my-2 text-gray-700 text-lg hover:text-green-500 duration-300 transition-colors cursor-pointer"
                        >
                          <Link to={`/categories/${c}`}>{c}</Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                </ul>
              </>
            )}
          </div>
          <div className="flex flex-row items-center gap-4 mt-2 lg:mt-0">
            <div className="icons flex flex-row gap-2 text-gray-400">
              <FontAwesomeIcon
                icon={faFacebook}
                className="hover:text-blue-600 cursor-pointer transition-colors"
              />
              <FontAwesomeIcon
                icon={faTwitter}
                className="hover:text-sky-500 cursor-pointer transition-colors"
              />
              <FontAwesomeIcon
                icon={faInstagram}
                className="hover:text-pink-500 cursor-pointer transition-colors"
              />
              <FontAwesomeIcon
                icon={faYoutube}
                className="hover:text-red-600 cursor-pointer transition-colors"
              />
              <FontAwesomeIcon
                icon={faTiktok}
                className="hover:text-black cursor-pointer transition-colors"
              />
            </div>
            <ul className="flex items-center gap-2">
              {!userLogin ? (
                <>
                  <li>
                    <NavLink
                      to="/login"
                      className={({ isActive }) =>
                        isActive ? activeClass : inActiveClass
                      }
                    >
                      Login
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/register"
                      className={({ isActive }) =>
                        isActive ? activeClass : inActiveClass
                      }
                    >
                      Register
                    </NavLink>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <NavLink
                      to="/register"
                      className={
                        "mx-2 py- text-base text-white bg-red-500 py-2 px-5 rounded-lg font-normal hover:font-bold duration-200 transition-all"
                      }
                      onClick={handleLogout}
                    >
                      Logout
                    </NavLink>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
