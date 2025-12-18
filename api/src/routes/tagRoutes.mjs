import { Router } from "express";
import { getTags } from "../controllers/tagController.mjs";

const router = Router();

router.get("/", getTags);

export default router;
