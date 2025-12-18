import { Router } from "express";
import mongoose from "mongoose";
import postRoutes from "./postRoutes.mjs";
import tagRoutes from "./tagRoutes.mjs";
import profileRoutes from "./profileRoutes.mjs";
import popularPostRoutes from "./popularPostRoutes.mjs";
import settingRoutes from "./settingRoutes.mjs";

const router = Router();

router.get("/health", (_req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  res.json({ status: isConnected ? "ok" : "degraded" });
});

router.use("/posts", postRoutes);
router.use("/tags", tagRoutes);
router.use("/profile", profileRoutes);
router.use("/popular-posts", popularPostRoutes);
router.use("/settings", settingRoutes);

export default router;
