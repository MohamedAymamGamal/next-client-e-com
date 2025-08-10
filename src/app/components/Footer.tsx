import React from "react";
import Image from "next/image";
import Link from "next/link";
const Footer = () => {
  return (
    <div className="mt-16 flex flex-col gap-8 md:gap-0 items-center md:flex-row md:items-start md:justify-between bg-gray-200  rounded-lg p-8">
      <div className="flex flex-col gap-4 md:items-start">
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
        <p> &copy; {new Date().getFullYear()} All rights reserved</p>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-600 items-center md:items-start">
        <p className="text-sm font-bold text-amber-600">Link</p>
        <Link href="/">Homepage</Link>
        <Link href="/">contact</Link>
        <Link href="/">terms of service</Link>
        <Link href="/">privacy policy</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-600 items-center md:items-start">
        <p className="text-sm font-bold text-amber-600">Link</p>
        <Link href="/">Homepage</Link>
        <Link href="/">contact</Link>
        <Link href="/">terms of service</Link>
        <Link href="/">privacy policy</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-600 items-center md:items-start">
        <p className="text-sm font-bold text-amber-600">Link</p>
        <Link href="/">Homepage</Link>
        <Link href="/">contact</Link>
        <Link href="/">terms of service</Link>
        <Link href="/">privacy policy</Link>
      </div>
    </div>
  );
};

export default Footer;
