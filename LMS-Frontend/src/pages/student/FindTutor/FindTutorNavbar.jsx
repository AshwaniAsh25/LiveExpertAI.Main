import { Link } from "react-router-dom";
import Logo from "../../../assets/home/logo.png";
import { HiOutlineUserCircle, HiOutlineSearch } from "react-icons/hi";

export default function FindTutorNavbar({
  searchValue,
  setSearchValue,
  currency,
  setCurrency
}) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b shadow-sm">
      <div className="flex items-center justify-between px-6 lg:px-20 py-3">

        {/* LOGO */}
        <Link to="/">
          <img src={Logo} alt="Logo" className="w-32" />
        </Link>

        {/* SEARCH */}
        <div className="flex items-center bg-gray-100 rounded-xl px-4 py-2 w-full max-w-xl mx-6">
          <HiOutlineSearch className="text-gray-500 w-5 h-5 mr-2" />
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search tutors, subjects, skills..."
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* ✅ Currency works */}
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="border rounded-lg px-3 py-1 text-sm"
          >
            <option value="INR">INR ₹</option>
            <option value="USD">USD $</option>
            <option value="EUR">EUR €</option>
          </select>

          <select className="border rounded-lg px-3 py-1 text-sm">
            <option>ENG</option>
          </select>

        </div>
      </div>
    </div>
  );
}
