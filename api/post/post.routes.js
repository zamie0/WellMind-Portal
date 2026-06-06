import { Router } from "express";
import { listPosts, seedPosts } from "./post.controller.js";

const router = Router();

router.get("/", listPosts);
router.post("/seed", seedPosts);

export default router;
