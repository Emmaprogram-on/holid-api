import { Router } from "express";
import {
  getHolidays,
  getHolidayById,
  createHoliday,
  updateHoliday,
  deleteHoliday,
} from "../controllers/holidays.controller";

const router = Router();

router.get("/", getHolidays);
router.get("/:id", getHolidayById);
router.post("/", createHoliday);
router.patch("/:id", updateHoliday);
router.delete("/:id", deleteHoliday);

export default router;
