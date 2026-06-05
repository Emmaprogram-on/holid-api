import { Router } from "express";
import { getWorkdays } from "../controllers/workdays.controller";

const router = Router();

router.get("/", getWorkdays);

export default router;
