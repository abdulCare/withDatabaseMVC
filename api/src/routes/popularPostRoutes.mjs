import { Router } from "express";
import { getPopularPosts } from "../controllers/popularPostController.mjs";

const router = Router();

router.get("/", getPopularPosts);

export default router;
