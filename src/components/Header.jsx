import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Header = () => {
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

             <Link to="/coffee/register" className="text-lg font-semibold">
              Sign Up
            </Link>

          </div>
        </div>
      </div> */}
      <Navbar />

      {/* Hero Content */}
      <div className="bg-black/60">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center md:text-left md:max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Would you like a Cup of Delicious Coffee?
          </h2>

          <p className="mt-4 text-gray-300 text-sm">
            It’s coffee time – Sip & Savor – Relaxation in every sip! Get the
            nostalgia back! Your companion of every moment! Enjoy the beautiful
            moments and make them memorable.
          </p>

          <button className="btn mt-6 bg-[#E3B577] border-none text-black hover:bg-[#d1a15f]">
            Learn More
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
