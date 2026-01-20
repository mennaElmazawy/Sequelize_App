import { Op } from "sequelize";
import { commentsModel } from "../../DB/models/comments.model.js";
import { userModel } from "../../DB/models/user.model.js";
import { postsModel } from "../../DB/models/posts.model.js";


//1.Create a bulk of Comments.
export const createComments = async (req, res, next) => {
    try {
        const commentsData = req.body;
        const comments = await commentsModel.bulkCreate(commentsData);
        return res.status(200).json({ message: "comments created" });
    } catch (error) {
        return res.status(400).json({ message: "Error",message:error.message });

    }


}

//2.Update the content of a specific comment by its ID. (Ensure that only the owner of the comment can perform this
//action) (The user id that wants to perform this action will be given in the body).

export const updateComments = async (req, res, next) => {
    try {
        const { commentId } = req.params;
        const { userId, content } = req.body;
        const comment = await commentsModel.findByPk(commentId)
        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }
        if (comment.userId != userId) {
            return res.status(403).json({ message: "You are not authorized to update this comment" });
        }
        if (!content) {
            return res.status(400).json({ message: "Content is required" });
        }
        comment.content = content;
        await comment.save();
        return res.status(200).json({ message: "comment updated" });
    } catch (error) {
       return res.status(400).json({ message: "Error",message:error.message });

    }
}


//3.find a comment for a specific post, user, and content. If the comment exists, return it, otherwise, create a new
//comment with the given details.

export const findOrCreateComments = async (req, res, next) => {
    try {
        const { postId, userId, content } = req.body;
        const [comment, created] = await commentsModel.findOrCreate({
            where: { postId, userId, content },
            defaults: { postId, userId, content }
        });
        return res.status(created ? 201 : 200).json({ comment, created });

    } catch (error) {
        return res.status(400).json({ message: "Error",message:error.message });

    }
}


//4.Retrieve all comments that contain a specific word in their content and return the number of comments matched
//(use find and count).

export const getCommentsByWord = async (req, res, next) => {
    try {
        const { word } = req.query;
        if (!word) {
            return res.status(400).json({ message: "Search word is required" });
        }
        const result = await commentsModel.findAndCountAll({
            where: {
                content: {
                    [Op.like]: `%${word}%`
                }
            },

        });
        if (result.count == 0) {
            return res.status(404).json({ message: "No comments found" });
        }
        return res.status(200).json({ count: result.count, comments: result.rows });

    } catch (error) {
        return res.status(400).json({ message: "Error",message:error.message });
    }
}


//5.Retrieve the 3 most recent comments for a specific post, ordered by creation date.
export const getRecentCommentsForPost = async (req, res, next) => {

    try {
        const { postId } = req.params;
        const comments = await commentsModel.findAll({
            where: { postId },
            order: [["createdAt", "DESC"]],
            limit: 3,
            attributes: ["id", "content", "createdAt"]

        });
        if (comments.length == 0) {
            return res.status(404).json({ message: "No comments found for this post" });
        }
        return res.status(200).json({ comments });

    } catch (error) {
       return res.status(400).json({ message: "Error",message:error.message });
    }
}


//6.Get Specific Comment By PK with User and Post Information.

export const getCommentByPK = async (req, res, next) => {

    try {
        const { id } = req.params;

        const comment = await commentsModel.findByPk(id, {
        
            attributes: ["id", "content"],
            include: [
                {
                    model: userModel,
                    attributes: ["id", "name", "email"]
                },
                {
                    model: postsModel,
                    attributes: ["id", "title", "content"]
                }
            ]
        });
        if (!comment) {
            return res.status(404).json({ message: "No comment found" });
        }
        return res.status(200).json(comment);
    } catch (error) {
        return res.status(400).json({ message: "Error",message:error.message });
    }
}