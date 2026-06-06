import { Router } from "express";
import { listAlerts, seedAlerts } from "./alert.controller.js";

const router = Router();

router.get("/", listAlerts);
router.post("/seed", seedAlerts);

export default router;
