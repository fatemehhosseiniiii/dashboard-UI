import Image from "next/image";
import {
  MdDashboard,
  MdOutlineQuestionAnswer,
  MdSupportAgent,
  MdSend,
} from "react-icons/md";
import {
  FiPhone,
  FiUser,
  FiMessageSquare,
  FiHeadphones,
  FiHelpCircle,
  FiLayout,
  FiMail,
} from "react-icons/fi";
import { HiOutlineChat } from "react-icons/hi";
import Link from "next/link";

export default function Sidebar({ isMobile = false, isOpen = false }) {
  return (
    // components/Sidebar.js

    <div
      className={`fixed min-h-screen ${
        isMobile ? (isOpen ? "block" : "hidden") : "hidden md:block"
      } md:block   md:w-[10%] lg:w-[18%] xl:w-[16%]
     right-0 top-0 bg-[#14B77D] text-white rounded-l-3xl flex flex-col items-center py-6 shadow-lg z-50`}
    >
      <div className="md:hidden lg:block mb-10 ">
        <img
          src="/images/sennikLogo.png"
          alt="سه نیک"
          className="w-full h-auto"
        />
      </div>
      <div className="hidden md:block lg:hidden w-[70%]  mt-1">
        <img
          src="/images/sennikMdLogo.png"
          alt="سه نیک"
          className=" w-full h-auto mr-[15%]"
        />
      </div>
      {/* p-1 rounded-lg hover:bg-[#009d8c] */}
      <ul className="w-full px-5 mt-6 md:mt-10  font-medium text-lg ">
        <Link href="/dashboard">
          <li className="flex items-center hover:scale-105  transition-transform duration-200 cursor-pointer mr-[15%] md:mr-[20%] mb-7">
            <FiLayout size={24} />
            <span className="mr-3 md:hidden lg:block">داشبورد</span>
          </li>
        </Link>
        <li className="flex items-center hover:scale-105 transition-transform duration-200 cursor-pointer mr-[15%] md:mr-[20%] mb-7">
          <HiOutlineChat size={24} />
          <span className="mr-3 md:hidden lg:block">سوالات پر تکرار</span>
        </li>
        <li className="flex items-center hover:scale-105 transition-transform duration-200 cursor-pointer mr-[15%] md:mr-[20%] mb-7">
          <FiHeadphones size={24} />
          <span className="mr-3 md:hidden lg:block">پشتیبانی</span>
        </li>
        <li className="flex items-center hover:scale-105 transition-transform duration-200 cursor-pointer mr-[15%] md:mr-[20%] mb-7">
          <MdSend size={24} />
          <span className="mr-3 md:hidden lg:block">ارسال تیکت</span>
        </li>
      </ul>

      <div className="w-[80%] border-t border-[#dbdbdb] border-opacity-30 mt-10 mr-[10%] "></div>

      <ul className="w-full px-6 space-y-8 text-right mt-12 font-medium text-lg ">
        <li className="flex items-center hover:scale-105 transition-transform duration-200 cursor-pointer mr-[15%] md:mr-[20%] mb-7">
          <FiUser size={24} />
          <span className="mr-3 md:hidden lg:block">حساب کاربری</span>
        </li>
        <li className="flex items-center hover:scale-105 transition-transform duration-200 cursor-pointer mr-[15%] md:mr-[20%] mb-7">
          <FiPhone size={24} />
          <span className="mr-3 md:hidden lg:block">تماس با ما</span>
        </li>
      </ul>
    </div>
  );
}
