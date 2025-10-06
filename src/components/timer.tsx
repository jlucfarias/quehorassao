"use client";

import { format } from "date-fns";
import { useLayoutEffect, useState } from "react";

type TimerProps = {
  defaultDate: Date;
  dateFormat: string;
};

export default function Timer({
  defaultDate,
  dateFormat
}: TimerProps) {
  const [currentDate, setCurrentDate] = useState<Date>(defaultDate);

  useLayoutEffect(() => {
    setTimeout(() => {
      setCurrentDate(new Date());
    }, 1000);
  }, [currentDate]);

  return (
    <p className="text-9xl font-mono font-bold">
      {format(currentDate, dateFormat)}
    </p>
  );
}
