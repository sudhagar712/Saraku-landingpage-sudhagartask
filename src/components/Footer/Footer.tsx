import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "../../assets/newlogo.png";
import { FaApple, FaFacebookF, FaYoutube, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { IoLogoGooglePlaystore } from "react-icons/io5";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 text-gray-800 border-t border-gray-200">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
        {/* Logo and Intro */}
        <div className="col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Logo" className="w-[150px]" />
          </div>
          <p className="text-sm leading-relaxed mb-4">
            A mobile billing software in Pondicherry with an online store to
            deliver your products by growing up your business digitally.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-3 flex-wrap text-gray-700">
            <a href="#" className="hover:text-pink-600 transition">
              <FaFacebookF className="text-2xl" />
            </a>
            <a href="#" className="hover:text-pink-600 transition">
              <FaYoutube className="text-2xl" />
            </a>
            <a href="#" className="hover:text-pink-600 transition">
              <FaInstagram className="text-2xl" />
            </a>
            <a href="#" className="hover:text-pink-600 transition">
              <FaWhatsapp className="text-2xl" />
            </a>
          </div>
        </div>

        {/* POS Links */}
        <div>
          <h3 className="font-semibold text-lg mb-3">POS</h3>
          <ul className="space-y-2 text-sm">
            <li>Bill History</li>
            <li>Dealers</li>
            <li>Assistants</li>
            <li>Customers</li>
            <li>Online Store</li>
            <li>Online Order</li>
          </ul>
        </div>

        {/* Outlet Types */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Outlet Types</h3>
          <ul className="space-y-2 text-sm">
            <li>Restaurants & Cafes</li>
            <li>Bakeries & Cake Shops</li>
            <li>Street Vendor</li>
            <li>Retail Stores</li>
            <li>Supermarkets</li>
            <li>Pharmacies</li>
            <li>Salons & Spas</li>
            <li>Wholesale Distributors</li>
            <li>Furniture Stores</li>
            <li>Fruit Shops</li>
            <li>Dress Shops</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>Home</li>
            <li>Industries</li>
            <li>Business Pricing</li>
            <li>Saraku Buyer App</li>
            <li>Partner With Us</li>
            <li>Gallery</li>
            <li>Blogs</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Get In Touch</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Mail size={16} className="text-pink-600 mt-1" />
              enquiry@sarakuapp.com
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="text-pink-600 mt-1" />
              (+91) 80155 19149
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={30} className="text-pink-600 mt-1" />
              No.179, 8/B, Eswaran Koil Street, Mettupalayam, Marie Oulgaret,
              Puducherry-605010
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={30} className="text-pink-600 mt-1" />
              3/71, 5th Cross Street, Sathya Nagar, Ramapuram, Chennai-600089
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6 md:flex-row md:justify-between md:items-center">
          {/* Company Info */}
          <div className="text-center md:text-left text-xs text-gray-600 space-y-1">
            <p>GST Registration Number: 34CICPM2303J1ZM</p>
            <p>Udyam Registration Number: UDYAM-PY-03-0019983</p>
            <p className="mt-2 font-medium">
              All Rights Reserved © 2025 | Iceberg Technologies
            </p>
          </div>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="flex items-center justify-center gap-2 border-2 border-black px-5 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
              <FaApple className="text-2xl" />
              <span>Download for iOS</span>
            </button>

            <button className="flex items-center justify-center gap-2 border-2 border-black px-5 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
              <IoLogoGooglePlaystore className="text-2xl" />
              <span>Download for Android</span>
            </button>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="mt-8 border-t border-gray-200 pt-4">
          <div className="flex flex-wrap justify-center gap-4 text-sm text-pink-600">
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="hover:underline">
              Terms & Conditions
            </a>
            <a href="#" className="hover:underline">
              Refund Policy
            </a>
            <a href="#" className="hover:underline">
              Shipping Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
