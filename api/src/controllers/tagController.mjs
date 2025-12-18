import Tag from "../models/Tag.mjs";

export async function getTags(_req, res, next) {
  try {
    const tags = await Tag.find({}).sort({ name: 1 }).lean();
    res.json(tags.map((tag) => tag.name));
  } catch (err) {
    next(err);
  }
}
