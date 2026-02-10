import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#F4F3F0] mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">☕</span>
            <h2 className="text-xl font-semibold">
              Espresso Emporium
            </h2>
          </div>

          <p className="text-sm text-gray-600 mb-4 max-w-md">
            Always ready to be your friend. Come & Contact with us
            to share your memorable moments, to share with your
            best companion.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 text-xl text-gray-700">
            <FaFacebookF className="cursor-pointer hover:text-black" />
            <FaTwitter className="cursor-pointer hover:text-black" />
            <FaInstagram className="cursor-pointer hover:text-black" />
          </div>

          {/* Contact */}
          <div className="mt-6 space-y-2 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              <FaPhoneAlt /> +88 01533 333 333
            </p>
            <p className="flex items-center gap-2">
              <FaEnvelope /> info@gmail.com
            </p>
            <p className="flex items-center gap-2">
              <FaMapMarkerAlt /> 72, Wall street, King Road, Dhaka
            </p>
          </div>
        </div>

        {/* Right */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Connect with Us
          </h3>

          <form className="space-y-4 max-w-sm">
            <input
              type="text"
              placeholder="Name"
              className="input input-bordered w-full"
            />
            <input
              type="email"
              placeholder="Email"
              className="input input-bordered w-full"
            />
            <textarea
              placeholder="Message"
              className="textarea textarea-bordered w-full"
            ></textarea>

            <button className="btn bg-[#E3B577] text-black border-none hover:bg-[#d1a15f]">
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div className="bg-black text-white text-center py-4 text-sm">
        Copyright © Espresso Emporium | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
