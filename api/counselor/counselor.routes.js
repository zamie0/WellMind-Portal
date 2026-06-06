import { Router } from "express";
import { createCounselor, listCounselors, loginCounselor, approveCounselor, rejectCounselor } from "./counselor.controller.js";

const router = Router();

// Test endpoint to verify API is working
router.get("/health", (_req, res) => {
  res.json({ ok: true, message: "Counselor API is working" });
});

router.get("/", listCounselors);
router.post("/", createCounselor);
router.post("/login", loginCounselor);
router.patch("/:id/approve", approveCounselor);
router.patch("/:id/reject", rejectCounselor);

export default router;
