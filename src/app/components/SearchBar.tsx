import { Search } from "lucide-react";
import React from "react";

const SearchBar = () => {
  return (
    <div className=" items-center gap-2 hidden sm:flex rounded-md ring-1 ring-gray-200 px-2 py-1 shadow-md">
      <Search />
      <input
        type="text"
        placeholder="Search"
        className="text-sm outline-none"
      />
    </div>
  );
};

export default SearchBar;
