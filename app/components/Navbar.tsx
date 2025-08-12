"use client";

import {
  FiUser,
  FiMoon,
  FiBell,
  FiMenu,
  FiSun,
  FiSearch,
} from "react-icons/fi";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import NotificationBox from "./NotificationBox";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      <nav
        className="fixed  
        w-full md:w-[88%] lg:w-[81%] xl:w-[83%] h-18 md:m-2 rounded-b-xl md:rounded-xl 
        left-0 bg-gray-200 text-white flex justify-between items-center shadow-lg shadow-black/35 z-30"
      >
        <div className="flex items-center space-x-6">
          <FiMenu
            className="mr-3 md:pointer-events-none hover:cursor-pointer"
            size={28}
            style={{ color: "#009d8c" }}
            onClick={() => setIsOpen(true)}
          />
          <span className="mr-3 text-lg" style={{ color: "#009d8c" }}>
            باشگاه مشتریان
          </span>
        </div>

        {isOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={closeSidebar}
          />
        )}

        <div className="flex items-center space-x-4 ml-8">
          <div className="flex flex-row-reverse space-x-12">
            <FiUser
              className="text-xl cursor-pointer"
              style={{ color: "#009d8c" }}
            />
            
            {/* بخش اصلاح شده برای Notification */}
            <div className="relative">
              <FiBell
                className="text-xl cursor-pointer"
                style={{ color: "#009d8c" }}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowNotifications(!showNotifications);
                }}
              />
              {showNotifications && (
                <div className="absolute left-5 top-12 z-50">
                  <NotificationBox />
                </div>
              )}
            </div>

            <FiSearch
              className="text-xl cursor-pointer"
              style={{ color: "#009d8c" }}
            />
          </div>
        </div>
      </nav>

      {isMobile && (
        <div
          className={`fixed top-0 right-0 h-full z-50 w-[45%] transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <Sidebar isMobile={true} isOpen={isOpen} />
        </div>
      )}
    </>
  );
}