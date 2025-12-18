import Profile from "../models/Profile.mjs";

export async function getProfile(_req, res, next) {
  try {
    const profile = await Profile.findOne({}).lean();
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.json(profile);
  } catch (err) {
    next(err);
  }
}
