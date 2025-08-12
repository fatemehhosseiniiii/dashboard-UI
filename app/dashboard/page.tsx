import TicketTable from "../components/TicketTable";
import StatCard from "../components/Card";
import { FiClock, FiFileText, FiInbox } from "react-icons/fi";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  return (
    <div className="w-full p-6">

      <div className="flex flex-col md:flex-row gap-[2%] p-[3%] w-full ">
        <div className="flex flex-col gap-[5%] w-full md:w-2/6 mb-4 ">
          <StatCard title="تیکت‌های باقی‌مانده" value="12" Icon={<FiInbox size={55} />} />
          <StatCard title="تاریخ پایان پشتیبانی" value="1404/12/30" Icon={<FiClock  size={55}/>} />
          <StatCard title="" value="" button={true} buttonText="تمدید قرارداد پشتیبانی" Icon={<FiFileText size={55} />}/>


        {/*  <Button variant="default" className="bg-gradient-to-r from-green-800 to-green-400 text-white w-1/2 h-12 
          transform transition-transform duration-300 ease-in-out hover:scale-105 mr-25"
         >تمدید قرارداد پشتیبانی</Button> */}
        </div>

        <div className="w-full md:w-4/6 max-h-[70vh]">
          <TicketTable />
        </div>

      </div>
    </div>
  );
}
