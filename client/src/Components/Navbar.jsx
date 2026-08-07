import React from "react";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <>
      <nav className="mb-20 flex items-center justify-between py-6">
        <div className="flex flex-shrink-0 items-center">
          <h1 className="text-2xl font-semibold">Srikrupa HD</h1>
        </div>
        <div className="flex items-center justify-center gap-4 m-8 text-2xl">
          <a
            href="https://www.linkedin.com/in/srikrupa-hd-834606171"
            target="_blank"
            rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a 
            href="https://github.com/Srikrupa20"
            target="_blank"
            rel="noopener noreferrer">
            <FaGithub />
          </a>
          {/* <a
            href="https://x.com/suranifaizan52"
            rel="noopener noreferrer"
            target="_blank">
            <FaTwitter />
          </a> */}
        </div>
      </nav>
    </>
  );
};
