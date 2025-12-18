import PopularPost from "../models/PopularPost.mjs";

export async function getPopularPosts(_req, res, next) {
  try {
    const popularPosts = await PopularPost.find({}).lean();
    res.json(popularPosts);
  } catch (err) {
    next(err);
  }
}
