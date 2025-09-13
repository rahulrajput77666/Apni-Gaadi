import React from "react";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

const NavbarOwner = () => {
  const { user } = useAppContext();

  return (
    <div className="h-28 md:h-32 flex items-center justify-between px-6 md:px-10 text-gray-500 border-b border-borderColor relative transition-all">
      <Link to="/">
        <img
          src={assets.logo}
          alt=""
          className="h-20 md:h-24 lg:h-28 w-auto object-contain max-h-full"
        />
      </Link>
      <p>Welcome, {user?.name || "Owner"}</p>
    </div>
  );
};

export default NavbarOwner;
