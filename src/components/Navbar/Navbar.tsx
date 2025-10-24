import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "../../assets/newlogo.png";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleDropdown = (name: string) =>
    setActiveDropdown(activeDropdown === name ? null : name);

  return (
    <>
      <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-6">
          <div className="flex items-center space-x-2">
            <img src={logo} alt="" className="w-[150px]" />
          </div>

          <ul className="hidden md:flex items-center space-x-8 text-gray-800 font-medium relative">
            <li
              className="flex items-center space-x-1 cursor-pointer hover:text-pink-600 relative"
              onMouseEnter={() => setActiveDropdown("industries")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <span>Industries</span>
              <ChevronDown size={18} />
              {activeDropdown === "industries" && (
                <div className="absolute top-8 left-0 bg-white border shadow-lg rounded-xl p-6 w-[700px] grid grid-cols-3 gap-4">
                  <div className="col-span-3 border-b pb-2 font-semibold text-gray-900">
                    Industries
                  </div>
                  {[
                    "Restaurants & Cafes",
                    "Wholesale Distributors",
                    "Bakeries & Cake Shops",
                    "Street Vendors",
                    "Salons & Spas",
                    "Furniture Shops",
                    "Retail Stores",
                    "Pharmacies",
                    "Fruits & Vegetables Shops",
                    "Supermarkets",
                    "Dress Shops",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="hover:text-pink-600 cursor-pointer text-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </li>

            <li className="cursor-pointer hover:text-pink-600">Pricing</li>

            <li
              className="flex items-center space-x-1 cursor-pointer hover:text-pink-600 relative"
              onMouseEnter={() => setActiveDropdown("billing")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <span>Billing Features</span>
              <ChevronDown size={18} />
              {activeDropdown === "billing" && (
                <div className="absolute top-8 left-0 bg-white border shadow-lg rounded-xl p-4 w-[400px] grid grid-cols-2 gap-4">
                  <div className="col-span-2 border-b pb-2 font-semibold text-gray-900">
                    Billing Features
                  </div>
                  {[
                    "GST Invoicing",
                    "Barcode Management",
                    "Purchase Entry",
                    "Expense Tracking",
                    "Reports & Analytics",
                    "Stock Alerts",
                    "Customer Loyalty Points",
                    "Multi-User Access",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="hover:text-pink-600 cursor-pointer text-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </li>

            <li
              className="flex items-center space-x-1 cursor-pointer hover:text-pink-600 relative"
              onMouseEnter={() => setActiveDropdown("store")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <span>Online Store Features</span>
              <ChevronDown size={18} />
              {activeDropdown === "store" && (
                <div className="absolute top-8 left-0 bg-white border shadow-lg rounded-xl p-4 w-[400px] grid grid-cols-2 gap-4">
                  <div className="col-span-2 border-b pb-2 font-semibold text-gray-900">
                    Online Store
                  </div>
                  {[
                    "Product Catalog",
                    "Add to Cart",
                    "Online Payments",
                    "Coupons & Discounts",
                    "Order Tracking",
                    "Delivery Management",
                    "Customer Reviews",
                    "SEO Optimization",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="hover:text-pink-600 cursor-pointer text-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </li>

            <li className="cursor-pointer hover:text-pink-600">
              Partner with Us
            </li>
            <li className="cursor-pointer hover:text-pink-600">Gallery</li>
            <li className="cursor-pointer hover:text-pink-600">About</li>
            <li className="cursor-pointer hover:text-pink-600">Contact</li>
          </ul>

          <button
            className="md:hidden text-gray-700 hover:text-pink-600 focus:outline-none"
            onClick={toggleMenu}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Offcanvas */}
        <div
          className={`fixed top-0 right-0 h-full w-3/4 sm:w-1/2 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center px-6 py-4 border-b">
            <span className="text-xl font-bold text-pink-600">SARAKU</span>
            <button
              className="text-gray-700 hover:text-pink-600 focus:outline-none"
              onClick={toggleMenu}
            >
              <X size={26} />
            </button>
          </div>

          <ul className="flex flex-col space-y-4 px-6 py-6 text-gray-700 font-medium text-lg">
            <li className="hover:text-pink-600 cursor-pointer">Industries</li>
            <li className="hover:text-pink-600 cursor-pointer">Pricing</li>

            {/* Billing Dropdown (mobile tap toggle) */}
            <li>
              <div
                className="flex justify-between items-center cursor-pointer hover:text-pink-600"
                onClick={() => toggleDropdown("billing")}
              >
                <span>Billing Features</span>
                <ChevronDown
                  size={18}
                  className={`transform transition-transform ${
                    activeDropdown === "billing" ? "rotate-180" : ""
                  }`}
                />
              </div>
              {activeDropdown === "billing" && (
                <ul className="mt-2 ml-4 space-y-2 text-sm text-gray-600">
                  <li>GST Invoicing</li>
                  <li>Barcode Management</li>
                  <li>Purchase Entry</li>
                  <li>Reports & Analytics</li>
                  <li>Stock Alerts</li>
                </ul>
              )}
            </li>

            {/* Online Store Dropdown (mobile tap toggle) */}
            <li>
              <div
                className="flex justify-between items-center cursor-pointer hover:text-pink-600"
                onClick={() => toggleDropdown("store")}
              >
                <span>Online Store Features</span>
                <ChevronDown
                  size={18}
                  className={`transform transition-transform ${
                    activeDropdown === "store" ? "rotate-180" : ""
                  }`}
                />
              </div>
              {activeDropdown === "store" && (
                <ul className="mt-2 ml-4 space-y-2 text-sm text-gray-600">
                  <li>Product Catalog</li>
                  <li>Coupons & Discounts</li>
                  <li>Order Tracking</li>
                  <li>Customer Reviews</li>
                  <li>Delivery Management</li>
                </ul>
              )}
            </li>

            <li className="hover:text-pink-600 cursor-pointer">
              Partner with Us
            </li>
            <li className="hover:text-pink-600 cursor-pointer">Gallery</li>
            <li className="hover:text-pink-600 cursor-pointer">About</li>
            <li className="hover:text-pink-600 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Backdrop */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/30 md:hidden"
            onClick={toggleMenu}
          />
        )}
      </nav>
    </>
  );
};

export default Navbar;
