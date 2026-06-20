import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import style from "./Footer.module.css";
import {
  faFacebook,
  faInstagram,
  faTiktok,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { NavLink } from "react-router";
import {
  faEnvelope,
  faLocation,
  faPhone,
  faVoicemail,
} from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  return (
    <>
      <footer className="bg-gray-900 text-gray-300 mt-16 py-10" id="footer">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-extrabold text-green-500 mb-3">
                FreshCart
              </h3>
              <p className="text-sm text-gray-400">
                Your one-stop shop for everything. Quality products, fast
                delivery.
              </p>
              <div className="flex flex-row gap-3 mt-4 text-gray-400">
                <FontAwesomeIcon
                  icon={faFacebook}
                  className="hover:text-blue-500 cursor-pointer duration-200 transition-colors text-lg"
                />
                <FontAwesomeIcon
                  icon={faTwitter}
                  className="hover:text-sky-400 cursor-pointer duration-200 transition-colors text-lg"
                />
                <FontAwesomeIcon
                  icon={faInstagram}
                  className="hover:text-pink-400 cursor-pointer duration-200 transition-colors text-lg"
                />
                <FontAwesomeIcon
                  icon={faYoutube}
                  className="hover:text-red-500 cursor-pointer duration-200 transition-colors text-lg"
                />
                <FontAwesomeIcon
                  icon={faTiktok}
                  className="hover:text-white cursor-pointer duration-200 transition-colors text-lg"
                />
              </div>
            </div>
            <div>
              <h4 className="text-white mb-3 font-bold">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <NavLink className="hover:text-green-400 transition-colors">
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink className="hover:text-green-400 transition-colors">
                    Products
                  </NavLink>
                </li>
                <li>
                  <NavLink className="hover:text-green-400 transition-colors">
                    Categories
                  </NavLink>
                </li>
                <li>
                  <NavLink className="hover:text-green-400 transition-colors">
                    Brands
                  </NavLink>
                </li>
                <li>
                  <NavLink className="hover:text-green-400 transition-colors">
                    Cart
                  </NavLink>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3">Contact Us</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <FontAwesomeIcon icon={faEnvelope} />{" "}
                  supportfreshcart@gmail.com
                </li>
                <li>
                  <FontAwesomeIcon icon={faPhone} />
                  +201234567890
                </li>
                <li>
                  <FontAwesomeIcon icon={faLocation} />
                  Cairo,Egypt
                </li>
              </ul>
            </div>
          </div>
          <div className="text-center border-t border-t-solid border-t-gray-700 mt-10 pt-5 text-gray-500">
            &copy; {new Date().getFullYear()} FreshCart. All Right Reversed.
          </div>
        </div>
      </footer>
    </>
  );
}
