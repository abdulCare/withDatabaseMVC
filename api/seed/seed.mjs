import dotenv from "dotenv";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import connectDatabase, { disconnectDatabase } from "../src/config/database.mjs";
import Post from "../src/models/Post.mjs";
import Tag from "../src/models/Tag.mjs";
import Profile from "../src/models/Profile.mjs";
import PopularPost from "../src/models/PopularPost.mjs";
import Setting from "../src/models/Setting.mjs";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function loadBlogData() {
  const jsonPath = path.resolve(__dirname, "../data/blogData.json");
  const fileData = await readFile(jsonPath, "utf8");
  return JSON.parse(fileData);
}

async function seed() {
  try {
    const blogData = await loadBlogData();
    await connectDatabase();

    await Promise.all([
      Post.deleteMany({}),
      Tag.deleteMany({}),
      Profile.deleteMany({}),
      PopularPost.deleteMany({}),
      Setting.deleteMany({}),
    ]);

    const postDocs = blogData.posts.map(({ id, ...rest }) => ({
      ...rest,
      slug: id,
    }));

    const tagDocs = blogData.tags.map((name) => ({ name }));

    await Post.insertMany(postDocs);
    await Tag.insertMany(tagDocs);
    await Profile.create(blogData.profile);
    await PopularPost.insertMany(blogData.popularPosts);
    await Setting.create(blogData.settings);

    console.log("Database seeded successfully");
  } catch (err) {
    console.error("Failed to seed database:", err);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
}

seed();
