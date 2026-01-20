import { userModel } from "../../DB/models/user.model.js";


//1.Create a new user (using build and save) (make sure that the email does not exist before) (Don’t forget to Handle
//validation errors).


export const createUser = async (req, res, next) => {

    try {
        const { name, email, password, role } = req.body;
        const isExist = await userModel.findOne({ where: { email } });
        if (isExist) {
            return res.status(409).json({ message: "Email already exists" });
        }
        const user = userModel.build({ name, email, password, role });
        await user.save();

        return res.status(201).json({ message: "User Added Successfully" });
    } catch (error) {
        if (error.name == "SequelizeValidationError") {
            return res.status(400).json({
                message: "Validation error",
                errors: error.errors.map(e => e.message)
            });
        }

        return res.status(400).json({ message: "Error", error: error.message });
    }
}

// 2.Create or update based on PK and use skip validation option.
export const createOrUpdateUser = async (req, res, next) => {

    try {

        const data = req.body;
        await userModel.upsert(data, { validate: false });
        return res.status(200).json({message: "user created or updated successfully"});


        // another solution
        // const { id } = req.params;
        // const data = req.body;
        // const user = await userModel.findByPk(id);

        // if (user) {
        //     await user.update(data, { validate: false });
        //     res.json({ message: "User created or updated Successfully", user });
        // } else {
        //     const newUser = await userModel.create(data);
        //     res.status(201).json({ message: "User created or updated Successfully", user: newUser });
        // }



    } catch (error) {
        if (error.name == "SequelizeValidationError") {
            return res.status(400).json({
                message: "Validation error",
                errors: error.errors.map(e => e.message)
            });
        }

        return res.status(400).json({ message: "Error", error: error.message });
    }
}

//3.Write an API endpoint to find a user by their email address.
export const getUserByEmail = async (req, res, next) => {
    try {
        const { email } = req.query;
        if (!email) {
            return res.status(400).json({  message: "Email is required" });
        }
        const user = await userModel.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: "no User found" });
        }
        return res.status(200).json({ user: user });


    } catch (error) {
        if (error.name == "SequelizeValidationError") {
            return res.status(400).json({
                message: "Validation error",
                errors: error.errors.map(e => e.message)
            });
        }

        return res.status(400).json({ message: "Error", error: error.message });
    }
}


//4.Retrieve a user by their PK, excluding the “role” field from the response.
export const getUserByPK = async (req, res, next) => {

    try {
        const { id } = req.params;
        const user = await userModel.findByPk(id, {
            attributes: { exclude: ["role"] }
        })
        if (!user) {
            return res.status(404).json({ message: "no User found" });
        }

        return res.status(200).json(user);

    } catch (error) {
        return res.status(400).json({ message: "Error", error });
    }
}