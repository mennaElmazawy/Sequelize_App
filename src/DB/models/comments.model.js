import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connectionDB.js";
import { postsModel } from "./posts.model.js";
import { userModel } from "./user.model.js";

class comments extends Model { }

export const commentsModel = comments.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true

        },


        content: {
            type: DataTypes.TEXT,

        },


    },
    
    {
        timestamps: true,
        sequelize: sequelize, 
        modelName: 'comment', 
    },
);


commentsModel.belongsTo(postsModel, { foreignKey: "postId" });
postsModel.hasMany(commentsModel, { foreignKey: "postId" });
commentsModel.belongsTo(userModel, { foreignKey: "userId" });
userModel.hasMany(commentsModel, { foreignKey: "userId" });


