import { Request, Response } from "express";
import { holidays } from "../data/holidays";

export function getHolidays(req: Request, res: Response) {
  const { year, state } = req.query;

  const targetYear = year ? Number(year) : new Date().getFullYear();

  if (Number.isNaN(targetYear)) {
    return res.status(400).json({
      success: false,
      error: { code: "INVALID_QUERY", message: "'year' must be a valid number" },
    });
  }

  let result = holidays.filter(
    (h) => new Date(h.date).getFullYear() === targetYear
  );

  if (typeof state === "string" && state.trim() !== "") {
    const requested = state.toLowerCase();
    result = result.filter((h) => {
      if (h.states === "all") return true;
      return h.states.some((s) => s.toLowerCase() === requested);
    });
  }

  return res.json({
    success: true,
    count: result.length,
    data: result,
  });
}

export function getHolidayById(req: Request, res: Response) {
  const { id } = req.params;
  const holiday = holidays.find((h) => h.id === id);

  if (!holiday) {
    return res.status(404).json({
      success: false,
      error: {
        code: "NOT_FOUND",
        message: `Holiday with id '${id}' not found`,
      },
    });
  }

  return res.json({ success: true, data: holiday });
}

export function getNextHoliday(_req: Request, res: Response) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = holidays
    .filter((h) => new Date(h.date) >= today)
    .sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

  if (upcoming.length === 0) {
    return res.status(404).json({
      success: false,
      error: {
        code: "NOT_FOUND",
        message: "No upcoming holiday found in the dataset",
      },
    });
  }

  const next = upcoming[0];
  const daysUntil = Math.ceil(
    (new Date(next.date).getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  return res.json({
    success: true,
    data: { ...next, daysUntil },
  });
}

export function createHoliday(_req: Request, res: Response) {
  return res.status(501).json({
    success: false,
    error: {
      code: "NOT_IMPLEMENTED",
      message: "Creating holidays will be wired to the database in Phase 2",
    },
  });
}

export function updateHoliday(_req: Request, res: Response) {
  return res.status(501).json({
    success: false,
    error: {
      code: "NOT_IMPLEMENTED",
      message: "Updating holidays will be wired to the database in Phase 2",
    },
  });
}

export function deleteHoliday(_req: Request, res: Response) {
  return res.status(501).json({
    success: false,
    error: {
      code: "NOT_IMPLEMENTED",
      message: "Deleting holidays will be wired to the database in Phase 2",
    },
  });
}
