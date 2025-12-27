import React, { useEffect, useContext } from "react";
import { IoSearch } from "react-icons/io5";
import { LuShoppingBag } from "react-icons/lu";
import { MdFastfood } from "react-icons/md";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { dataContext } from "../context/UserContext";
import { food_items } from "../food";
import { useSelector } from "react-redux";

function Nav() {
  const { input, setInput, setCate, setShowCart } = useContext(dataContext);

  useEffect(() => {
    const newList = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(input.toLowerCase())
    );
    setCate(newList);
  }, [input, setCate]);

  const items = useSelector((state) => state.cart);

  return (
    <div className="w-full h-[100px] flex items-center justify-between px-5 md:px-8 bg-gray-100 shadow-md">
      {/* Left section: Logo + Title */}
      <div className="flex items-center gap-3">
        <div className="w-[60px] h-[60px] bg-white flex items-center justify-center rounded-md shadow-xl">
          <MdFastfood className="w-[30px] h-[30px] text-green-500" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-green-600">FoodieHub</h1>
      </div>

      {/* Middle section: Search bar */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-[40%] md:w-[50%] h-[60px] flex items-center gap-5 px-5 bg-white rounded-md shadow-md"
      >
        <IoSearch className="w-[20px] h-[20px] text-green-500" />
        <input
          type="text"
          placeholder="Search Item ..."
          className="w-full outline-none text-[16px] md:text-[20px]"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </form>

      {/* Right section: Cart + Auth buttons */}
      <div className="flex items-center gap-6">
        {/* Cart */}
        <div
          className="w-[60px] h-[60px] bg-white flex items-center justify-center rounded-md shadow-xl relative cursor-pointer"
          onClick={() => setShowCart(true)}
        >
          {items.length > 0 && (
            <span className="absolute top-0 right-2 w-[20px] h-[20px] bg-green-500 text-white text-xs flex items-center justify-center rounded-full">
              {items.length}
            </span>
          )}
          <LuShoppingBag className="w-[30px] h-[30px] text-green-500" />
        </div>

        {/* Clerk Auth */}
        <SignedOut>
          <SignInButton />
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </div>
  );
}

export default Nav;
