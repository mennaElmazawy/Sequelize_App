import { Router } from "express";
import { createPosts, deletePost, getAllPosts, getPostsWithCommentCount } from "./posts.services.js";

const postsRouter = Router();




postsRouter.post("/", createPosts)
postsRouter.delete("/:postId", deletePost)
postsRouter.get("/details", getAllPosts)
postsRouter.get("/comment-count", getPostsWithCommentCount)

export default postsRouter;