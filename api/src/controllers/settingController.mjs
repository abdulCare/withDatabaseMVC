import Setting from "../models/Setting.mjs";

export async function getSettings(_req, res, next) {
  try {
    const settings = await Setting.findOne({}).lean();
    if (!settings) {
      return res.status(404).json({ message: "Settings not found" });
    }
    res.json(settings);
  } catch (err) {
    next(err);
  }
}
