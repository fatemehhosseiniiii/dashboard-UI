'use client';
import { useEffect, useState } from "react";

interface Ticket {
  id: number;
  title: string;
  status: string;
  date: string;
}

export default function TicketTable() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    fetch("/api/tickets")
      .then(res => res.json())
      .then(data => setTickets(data));
  }, []);

  const filteredTickets = tickets.filter(ticket =>
    ticket.title.toLowerCase().includes(search.toLowerCase()) &&
    (filterStatus === "" || ticket.status === filterStatus)
  );

  return (
    <div className="bg-white rounded-xl shadow-2xl p-5 overflow-y-auto">
      <h2 className="text-lg font-bold text-right mb-4 text-green-800">لیست تیکت‌ ها</h2>

      {/* سرچ و فیلتر */}
      <div className="flex flex-col md:flex-row gap-3 mb-5 justify-between h-10">
        <input
          type="text"
          placeholder="جست و جو بر اساس عنوان ... "
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border-2 border-green-200 focus:border-green-500 focus:ring-2 focus:ring-green-300 p-2 rounded-lg w-full md:w-2/4 text-right transition-all duration-300"
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border-2 border-green-200 focus:border-green-500 focus:ring-2 focus:ring-green-300 p-2 rounded-lg w-full md:w-1/4 text-right text-gray-500 transition-all duration-300"
        >
          <option value="">همه وضعیت‌ها</option>
          <option value="باز">باز</option>
          <option value="در حال بررسی">در حال بررسی</option>
          <option value="بسته">بسته</option>
        </select>
      </div>

      {/* جدول */}
      <table className="w-full text-right border-collapse overflow-hidden rounded-lg">
        <thead>
          <tr className="bg-green-100 text-green-900">
            <th className="p-3">شناسه</th>
            <th className="p-3">عنوان تیکت</th>
            <th className="p-3">وضعیت</th>
            <th className="p-3">تاریخ ثبت تیکت</th>
          </tr>
        </thead>
        <tbody>
          {filteredTickets.map((ticket, index) => (
            <tr
              key={ticket.id}
              className="hover:bg-green-50 transition-all duration-300 ease-in-out transform hover:scale-[1.01]"
              style={{
                animation: `fadeIn 0.4s ease forwards`,
                animationDelay: `${index * 0.05}s`,
                opacity: 0
              }}
            >
              <td className="p-3">{ticket.id}</td>
              <td className="p-3">{ticket.title}</td>
              <td className="p-3">{ticket.status}</td>
              <td className="p-3">{ticket.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* انیمیشن fadeIn */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
