import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FiFileText } from "react-icons/fi";
import { icons } from "lucide-react";

type CardProps = {
  title: string;
  value: string;
  Icon: React.ReactNode;
  button?: boolean;
  buttonText?: string;
};

export default function StatCard({
  title,
  value,
  Icon,
  button,
  buttonText,
}: CardProps) {
  return (
    <Card className=" border-gray-100 shadow-xl w-full h-30 transform transition-transform duration-300 ease-in-out hover:scale-105 mb-2  ">
      <CardContent className="flex items-center h-full">
        <div className="flex  items-center justify-center w-1/3 h-full rounded-r-lg bg-gradient-to-r from-green-800 to-green-400 text-white">
          {Icon}
        </div>
        <div className=" flex flex-col items-center justify-center w-2/3 p-2 ">
          <p className="text-md mb-2 text-gray-800">{title}</p>
          <h2 className="text-2xl font-bold">{value}</h2>
          {button && (
            <Button className="text-md cursor-pointer" variant="link">
              {buttonText}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
