import { NextResponse } from "next/server";

export async function GET() {
  const data = [
    { id: 1, title: "مشکل ورود به سیستم", status: "باز", date: "1404/05/10" },
    { id: 2, title: "خطای سرور", status: "در حال بررسی", date: "1404/05/09" },
    { id: 3, title: "درخواست قابلیت جدید", status: "بسته", date: "1404/05/08" },
    { id: 4, title: "مشکل اتصال", status: "باز", date: "1404/05/07" },
  ];

  return NextResponse.json(data);
}
