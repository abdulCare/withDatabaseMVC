import Post from "../models/Post.mjs";

const formatPost = (postDoc) => {
  if (!postDoc) {
    return null;
  }
  const { _id, slug, __v, ...rest } = postDoc.toObject ? postDoc.toObject() : postDoc;
  return { ...rest, id: slug };
};

export async function getPosts(_req, res, next) {
  try {
    const posts = await Post.find({}).sort({ date: -1 });
    res.json(posts.map(formatPost));
  } catch (err) {
    next(err);
  }
}

export async function getPostById(req, res, next) {
  try {
    const post = await Post.findOne({ slug: req.params.id });
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(formatPost(post));
  } catch (err) {
    next(err);
  }
}
