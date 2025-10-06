"use client";

import { calculateBackgroundLuminosity, calculateTextLuminosity } from "@/lib/utils";
import { useLayoutEffect, useState } from "react";

type MainProps = {
  defaultDate: Date;
};

export default function Main({
  children,
  defaultDate,
}: Readonly<{
  children: React.ReactNode;
}> & MainProps) {
  const [currentDate, setCurrentDate] = useState<Date>(defaultDate);
  const backgroundLuminosity = calculateBackgroundLuminosity(currentDate);
  const textLuminosity = calculateTextLuminosity(currentDate);

  useLayoutEffect(() => {
      setTimeout(() => {
        setCurrentDate(new Date());
      }, 1000);
    }, [currentDate]);

  return (
    <main
      className="flex flex-col gap-[32px] row-start-2 items-center justify-center min-h-screen"
      style={{
        backgroundColor: `oklch(${backgroundLuminosity} 0 0)`,
        color: `oklch(${textLuminosity} 0 0)`,
      }}
    >
      {children}
    </main>
  );
}
