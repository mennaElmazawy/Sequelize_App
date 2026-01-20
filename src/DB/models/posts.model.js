import { DataTypes, Model, Sequelize } from "sequelize";
import { sequelize } from "../connectionDB.js";
import { userModel } from "./user.model.js";



class posts extends Model { }

export const postsModel = posts.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true

        },

        title: {
            type: DataTypes.STRING,
        },

        content: {
            type: DataTypes.TEXT,

        },


    },
    
    {
        timestamps: true,
        sequelize: sequelize, 
        modelName: 'post', 
        paranoid: true,
    },
);

postsModel.belongsTo(userModel, { foreignKey: "userId" });
userModel.hasMany(postsModel, { foreignKey: "userId" });

