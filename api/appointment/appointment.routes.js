import { Router } from "express";
import { listAppointments, seedAppointments } from "./appointment.controller.js";

const router = Router();

router.get("/", listAppointments);
router.post("/seed", seedAppointments);

export default router;
