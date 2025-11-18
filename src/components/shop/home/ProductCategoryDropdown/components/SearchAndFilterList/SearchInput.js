import React, { useContext, useState } from "react";


export const SearchInput = (props) => {
  const { search, setSearch, fetchFilteredProducts } = props;

  const searchHandle = (event) => {
    setSearch(event.target.value);
    fetchFilteredProducts({ searchValue: event.target.value });
  };

  const clearInput = () => {
    setSearch("");
    fetchFilteredProducts({ searchValue: "" });
  };


  return <div className="my-4 flex items-center justify-between">
    <input
      value={search}
      onChange={searchHandle}
      className="px-4 text-xl py-4 focus:outline-none w-full"
      type="text"
      placeholder="Search products (by name/description)..."
    />
    <div onClick={clearInput} className="cursor-pointer">
      <svg
        className="w-8 h-8 text-gray-700 hover:bg-gray-200 rounded-full p-1"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </div>
  </div>
}