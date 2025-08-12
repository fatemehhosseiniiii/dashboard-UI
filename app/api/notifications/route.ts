import { NextResponse } from "next/server";

export async function GET() {
  const data=[
    { title: "تیکت شماره 1234 نیازمند بررسی است.", time: "10 دقیقه پیش" },
    { title: "فایل جدیدی آپلود شد.", time: "1 ساعت پیش" },
    { title: "سیستم به روزرسانی شد.", time: "دیروز" },
    { title: "یک پیام جدید دریافت کردید.", time: "2 دقیقه پیش" }
  ];
  return NextResponse.json(data);
}
