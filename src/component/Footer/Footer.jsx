import novaCart2 from "../../assets/logo.png";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <footer>
      {localStorage.getItem("token") ? (
        <div className="bg-gradient-to-bl from-violet-800 to-violet-950 text-gray-200">
          <div className="container m-auto p-8 mt-10 md:grid md:grid-cols-3 md:gap-10 justify-between items-center">
            <div className="flex flex-col text-center">
              <img src={novaCart2} className="w-3/5 ms-14" alt="" />
              <p>
                NovaCart is your one-stop destination for quality products. From
                fashion to electronics, we bring you the best brands at
                competitive prices with a seamless shopping experience.
              </p>
            </div>
            <div className="flex flex-col items-center pt-5">
              <ul>
                <li>
                  <span className="me-3">
                    <i className="fa-solid fa-mobile"></i>
                  </span>
                  +1 (800) 123-4567
                </li>
                <li>
                  <span className="me-3">
                    <i className="fa-solid fa-location-dot"></i>
                  </span>
                  123 Commerce Street, New York, NY 10001
                </li>
                <li>
                  <span className="me-1">
                    <i className="fa-regular fa-envelope"></i>
                  </span>{" "}
                  support@novacart.com
                </li>
              </ul>
              <ul className="flex gap-5 pt-10 ">
                <li>
                  <a
                    href=""
                    className="bg-violet-900 rounded-full px-[14px] py-2 hover:bg-violet-700 transition-all  duration-500"
                  >
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="bg-violet-900 rounded-full px-3 py-2 hover:bg-violet-700 transition-all  duration-500"
                  >
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="bg-violet-900 rounded-full px-3 py-2 hover:bg-violet-700 transition-all  duration-500"
                  >
                    <i className="fa-brands fa-x-twitter"></i>
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="bg-violet-900 rounded-full px-3 py-2 hover:bg-violet-700 transition-all  duration-500"
                  >
                    <i className="fa-brands fa-tiktok"></i>
                  </a>
                </li>
              </ul>
            </div>
            <div className="text-center pt-5 md:text-left">
              <h4 className="font-bold py-2">Shop</h4>
              <ul className="flex md:h-auto transition-all duration-700 flex-col gap-2 justify-center ">
                <li>
                  <Link to="/products" className=" capitalize hover:text-violet-500 transition-all duration-400 ">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link to="/categories" className=" capitalize hover:text-violet-500 transition-all duration-400">
                    categories
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className=" capitalize hover:text-violet-500 transition-all duration-400">
                    cart
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist" className=" capitalize hover:text-violet-500 transition-all duration-400">
                    wishlist
                  </Link>
                </li>
                <li>
                  <Link to="/products" className=" capitalize hover:text-violet-500 transition-all duration-400">
                    products
                  </Link>
                </li>
                <li>
                  <Link to="/brands" className=" capitalize hover:text-violet-500 transition-all duration-400">
                    brands
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-violet-900 w-full h-[1px]"></div>
          <div className="text-center py-5 text-gray-400">
            <p>© 2025 NovaCart. All rights reserved.</p>
          </div>
        </div>
      ) : (
        <div></div>
      )}
    </footer>
  );
}
