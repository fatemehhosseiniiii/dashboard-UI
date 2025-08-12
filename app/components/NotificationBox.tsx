"use client";

import { useEffect, useState } from "react";
import { FiBell, FiX, FiCheckCircle } from "react-icons/fi";

interface Notification {
  id: number;
  title: string;
  time: string;
}

export default function NotificationBox() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    fetch("/api/notifications")
      .then(res => res.json())
      .then(data => {
        setNotifications(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  
  return (
    <div className="relative">


     
        
        <div className="w-70 max-h-64 overflow-y-auto shadow-md rounded-md">
          {loading ? (
            <div className="p-4 flex justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-500"></div>
            </div>
          ) : notifications.length === 0 ? (
            <div className="p-4 text-center text-gray-500 text-sm flex flex-col items-center">
              <FiCheckCircle size={24} className="text-green-400 mb-2" />
              <p>اعلانی وجود ندارد</p>
            </div>
          ) : (
            notifications.map(notif => (
              <div
              key={notif.id}
                className={`p-3 border-b border-green-50 transition-colors
                  bg-green-50
                  hover:bg-green-100 `}
              >
                <div className="flex justify-between items-start">
                  <p className={`font-medium text-green-800`}>
                    {notif.title}
                  </p>
                 
                </div>
                <div className="mt-1 text-xs text-green-400">
                  {notif.time}
                </div>
              </div>
            ))
          )}
        </div>
        
      </div>
  
  );
}