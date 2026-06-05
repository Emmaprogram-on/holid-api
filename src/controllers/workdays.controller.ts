import { Request, Response } from "express";
import { holidays } from "../data/holidays";

export function getWorkdays(req: Request, res: Response) {
  const { from, to } = req.query;

  if (typeof from !== "string" || typeof to !== "string") {
    return res.status(400).json({
      success: false,
      error: {
        code: "INVALID_QUERY",
        message: "Both 'from' and 'to' query parameters are required (YYYY-MM-DD)",
      },
    });
  }

  const start = new Date(from);
  const end = new Date(to);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return res.status(400).json({
      success: false,
      error: {
        code: "INVALID_DATE",
        message: "Invalid date format. Use YYYY-MM-DD.",
      },
    });
  }

  if (start > end) {
    return res.status(400).json({
      success: false,
      error: {
        code: "INVALID_RANGE",
        message: "'from' date must be on or before 'to' date",
      },
    });
  }

  const holidayDates = new Set(holidays.map((h) => h.date));

  let workdays = 0;
  let weekends = 0;
  let holidayCount = 0;

  const cursor = new Date(start);
  while (cursor <= end) {
    const day = cursor.getDay();
    const iso = cursor.toISOString().split("T")[0];

    const isWeekend = day === 0 || day === 6;
    const isHoliday = holidayDates.has(iso);

    if (isWeekend) weekends++;
    else if (isHoliday) holidayCount++;
    else workdays++;

    cursor.setDate(cursor.getDate() + 1);
  }

  return res.json({
    success: true,
    data: {
      from,
      to,
      workdays,
      weekends,
      holidays: holidayCount,
    },
  });
}
