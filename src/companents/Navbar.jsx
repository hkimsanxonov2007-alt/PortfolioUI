import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full px-5 md:px-20 min-h-[10vh] flex justify-end items-center relative">
      {/* Desktop va Mobile button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-3xl text-black"
      >
        ☰
      </button>

      {/* Navbar links */}
      <ul
        className={`
          ${open ? "flex" : "hidden"}
          md:flex
          flex-col md:flex-row
          justify-center items-center
          gap-5 md:gap-10
          absolute md:static
          top-full right-5
          bg-white md:bg-transparent
          shadow-md md:shadow-none
          p-5 md:p-0
          z-50
        `}
      >
        <li className="text-black text-[20px] font-medium hover:text-[#FF6464] cursor-pointer active:text-blue-900">
          <NavLink to={"/"}>Works</NavLink>
        </li>
        <li className="text-black text-[20px] font-medium hover:text-[#FF6464] cursor-pointer active:text-blue-900">
          <NavLink to={"/blog"}>Blog</NavLink>
        </li>
        <li className="text-black text-[20px] font-medium hover:text-[#FF6464] cursor-pointer active:text-blue-900">
          <NavLink to={"/contact"}>Contact</NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Navbar;

// function Navbar() {
//   return (
//     <div className="w-full px-20 h-[10vh] flex justify-end items-center md:flex-row">
//       <ul className="flex justify-center items-center gap-10">
//         <li className="text-[#000000] text-[20px] font-medium">Works</li>
//         <li className="text-[#000000] text-[20px] font-medium">Blog</li>
//         <li className="text-[#000000] text-[20px] font-medium">Contact</li>
//       </ul>
//     </div>
//   );
// }
