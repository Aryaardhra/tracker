import { useAuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";

const Navbar = () => {
  const { user, logout } = useAuthContext();
  const navigate = useNavigate();

  const logoutHandler = () => {
    logout();
    navigate("/");
  };
  return (
    <div className="flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white">
      <Link to="/">
        <img className="cursor-pointer rounded-xl w-6 md:w-8" src={logo} alt="logo" />
      </Link>
      <div className="flex items-center gap-5 text-gray-700">
        {!user ? (
          <button
            onClick={() => navigate("/login")}
            className="border rounded-full text-sm px-4 py-1"
          >
            Login
          </button>
        ) : (
          <div className="flex items-center gap-5 text-gray-700">
            <p>Hi {user?.name}</p>
            <button
              onClick={logoutHandler}
              className="border rounded-full text-sm px-4 py-1"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
