import { useState } from "react";
import { Link } from "react-router-dom";
import { Images } from "../../../assets";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full shadow-md bg-white/70  backdrop-blur-lg z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-gray-800"
        >
          <img src={Images.logo} alt="Logo" className="h-10 w-auto" />
          <span className="hidden md:flex">Users</span>
        </Link>

        <nav className="hidden md:flex">
          <ul className="flex gap-8 text-gray-700 font-medium">
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
            </li>
          </ul>
        </nav>

        <button
          className="md:hidden text-gray-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <img src={Images.close_icon} alt="close icon" className="h-5 w-5" />
          ) : (
            <img src={Images.humburger} alt="humburger" className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile  */}
      {isOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-xl shadow-lg">
          <ul className="flex flex-col gap-4 px-6 py-4 text-gray-700 font-medium">
            <li>
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="hover:text-blue-600 transition-colors text-[12px]"
              >
                Home
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
