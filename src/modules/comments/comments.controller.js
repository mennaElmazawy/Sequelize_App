import { Router } from "express";
import { createComments, findOrCreateComments, getCommentByPK, getCommentsByWord, getRecentCommentsForPost, updateComments } from "./comments.services.js";



const commentsRouter = Router();



commentsRouter.post("/", createComments) ;
commentsRouter.patch("/:commentId", updateComments) ;
commentsRouter.post("/findOrCreate", findOrCreateComments) ;
commentsRouter.get("/search", getCommentsByWord) ;
commentsRouter.get("/newest/:postId", getRecentCommentsForPost) ;
commentsRouter.get("/details/:id", getCommentByPK) ;



export default commentsRouter;