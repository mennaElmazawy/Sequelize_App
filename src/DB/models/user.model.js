import { DataTypes, Sequelize } from "sequelize";
import { sequelize } from "../connectionDB.js";

export const userModel = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true

    },

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: {
                msg: "Invalid email format"
            }
        }
    },

    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            checkPasswordLength(value) {
                if (!value || value.length < 6) {
                    throw new Error("Password length must be greater than 6 characters")
                }

            }
        }
    },

    role: {
        type: DataTypes.ENUM,
        values: ["User", "Admin"],
        defaultValue: "User"
    },


},
    {
        timestamps: true,
        hooks: {
            beforeCreate(user) {
                checkNameLength(user);
            }

        }
    }
);
function checkNameLength(user) {
    if (!user.name || user.name.length <= 2) {
        throw new Error("Name must be greater than 2 characters");
    }
}

