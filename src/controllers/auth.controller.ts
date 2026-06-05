import { Request, Response } from "express";

export function login(_req: Request, res: Response) {
  return res.status(501).json({
    success: false,
    error: {
      code: "NOT_IMPLEMENTED",
      message: "JWT login will be implemented in Phase 4",
    },
  });
}
