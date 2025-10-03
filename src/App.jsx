import { useState } from "react";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { BsPersonFill } from "react-icons/bs";
import { IoLogoStencil } from "react-icons/io5";

function App() {
  return (
    <>
      <div>
        <header className="max-w-[1400px] h-[10vh] mx-auto px-10 bg-gradient-to-b from-zinc-200 to-zinc-600 text-white flex justify-between items-center sticky top-0">
          <div className="font-semibold text-3xl">
            {" "}
            <IoLogoStencil className="font-bold cursor-pointer bg-gradient-to-b from-blue-300 to-blue-600" />{" "}
          </div>
          <nav>
            <ul className="flex items-center gap-8 font-semibold text-[18px] ">
              <li className="hover:text-blue-700">
                <a href="">Home</a>
              </li>
              <li className="hover:text-blue-700">
                <a href="">About</a>
              </li>
              <li className="hover:text-blue-700">
                <a href="">Photo</a>
              </li>
            </ul>
          </nav>
          {/* search bar */}
          <div className="flex w-[20vw] px-4 py-1 border-0 hover:border-2 border-blue-500  rounded-2xl">
            <input
              type="text"
              placeholder="Search......!"
              className="w-full px-2 py-1 outline-0"
            />
          </div>
          {/* icon bar */}
          <div className="flex gap-6 font-bold text-2xl cursor-pointer">
            <div>
              {" "}
              <RiShoppingBag4Fill className="hover:text-blue-700" />{" "}
            </div>
            <div>
              {" "}
              <BsPersonFill className="hover:text-blue-700" />{" "}
            </div>
          </div>
        </header>
      </div>
    </>
  );
}

export default App;
