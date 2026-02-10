import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const ShortHeader = () => {
  return (
    <header
      className="bg-cover bg-center text-white"
      style={{
        backgroundImage: "url('https://i.ibb.co/6b6QFzL/coffee-bg.jpg')",
      }}
    >
      {/* Top Bar */}
      {/* <div className="bg-black/70">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-2">
          <div className="flex w-full justify-between mr-4">
            <div className="flex">
              <span className="text-xl">☕</span>

              <Link to="/" className="text-lg font-semibold">
                Espresso Emporium
              </Link>
            </div>

            <Link to="/coffee/users" className="text-lg font-semibold">
              Users
            </Link>

            <Link to="/coffee/login" className="text-lg font-semibold">
              Sign In
            </Link>
          </div>
        </div>
      </div> */}
      <Navbar />
    </header>
  );
};

export default ShortHeader;
