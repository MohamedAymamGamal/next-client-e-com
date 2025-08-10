import Link from "next/link";
import Image from "next/image";
import SearchBar from "./SearchBar";
import { Bell, Home, ShoppingBagIcon } from "lucide-react";
const Navbar = () => {
  return (
    <div className="flex w-full justify-between items-center border-b border-gray-200 py-2 px-4">
      <Link href="/" className="flex items-center gap-2">
        <Image
          width={36}
          height={36}
          alt="logo"
          src="/logo.png"
          className="cursor-pointer w-6 h-6 md:w-9 md:h-9"
        />
        <p
          className="text-2xl hidden md:block font-mdeium tracking-wider
        "
        >
          EcomGithub
        </p>
      </Link>
      <div className="flex items-center gap-4">
        <SearchBar />
        <Link href="/">
          <Home className="w-4 h-4 coursor-pointer text-2xl text-gray-600 " />
        </Link>
        <Bell className="w-4 h-4 coursor-pointer text-2xl text-gray-600 " />
        <ShoppingBagIcon className="w-4 h-4 coursor-pointer text-2xl text-gray-600 " />
        <Link href="/login" />
      </div>
    </div>
  );
};

export default Navbar;
