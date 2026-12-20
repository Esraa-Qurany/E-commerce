import NovaCart from "../../assets/logoedit.png";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { UserContext } from "../../Context/UserContext";
import { cartContext } from "../../Context/CartContext";

export default function Navbar() {
  const [openNav, setOpenNav] = useState(false);
  function handleNavClick() {
    setOpenNav(!openNav);
  }

  const { cart } = useContext(cartContext);
  const { token, setToken } = useContext(UserContext);
  const navigate = useNavigate();
  function handleLogout() {
    setToken(null);
    navigate("/login");
    localStorage.clear();
  }

  return (
    <nav className="bg-white border border-1 shadow-md py-2 z-20 w-full fixed">
      <div className=" container m-auto p-2 md:flex justify-between">
        <div className="flex flex-col justify-between md:flex-row md:gap-2">
          <div className="flex justify-between">
            <img src={NovaCart} className="w-28" alt="site logo" />
            <button
              onClick={() => handleNavClick()}
              className="md:hidden text-2xl border border-slate-600 text-slate-600 px-4 rounded-lg focus:outline focus:border-2 focus:border-slate-600 focus:outline-slate-600"
            >
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
          {localStorage.getItem("token")?(<ul
            className={`flex ${
              openNav ? "h-48" : "h-0"
            } md:h-auto overflow-hidden transition-all  duration-700 flex-col md:flex-row gap-2 justify-center items-center text-gray-600`}
          >
            <li>
              <NavLink to="/home" className=" capitalize hover:text-violet-500">
                home
              </NavLink>
            </li>
            <li>
              <NavLink to="/products" className=" capitalize hover:text-violet-500">
                products
              </NavLink>
            </li>
            <li>
              <NavLink to="/categories" className=" capitalize hover:text-violet-500">
                categories
              </NavLink>
            </li>
            <li>
              <NavLink to="/brands" className="hover:text-violet-500 capitalize">
                brands
              </NavLink>
            </li>
          </ul>):(<div></div>)}
        </div>
        <div
          className={`${
            openNav ? "h-16" : "h-0"
          } md:h-auto overflow-hidden transition-all duration-700 md:flex`}
        >
          <div className="flex items-center justify-center flex-col md:flex-row md:gap-4 md:justify-between">
            {localStorage.getItem("token")? (<div className="flex items-center justify-center gap-4 ">
              <NavLink
                to="/cart"
                className="hover:text-violet-500 relative capitalize text-2xl text-gray-600"
              >
                <i className="fa-solid fa-cart-shopping"></i>
                <span className="bg-violet-800 px-2  text-sm rounded-2xl absolute top-[-5px] right-[-10px] text-white">
                  {cart?.numOfCartItems}
                </span>
              </NavLink>
              <NavLink to="/wishList"
                className="hover:text-violet-500 relative capitalize text-2xl text-gray-600">
                <i className="fa-solid fa-heart"></i>
              </NavLink>
            </div>):(<div></div>)}
            <ul className="flex flex-col md:flex-row md:gap-2 items-center justify-center text-gray-600">
              {!token ? (
                <>
                  <li>
                    <NavLink to="/login" className='hover:text-violet-500'>login</NavLink>
                  </li>
                  <li>
                    <NavLink to="/register" className='hover:text-violet-500'>register</NavLink>
                  </li>
                </>
              ) : (
                <li>
                  <button onClick={handleLogout}>logout</button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
