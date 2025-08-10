import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-orange-500">Xarala Courses</h1>
        <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">
          Dashboard
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
