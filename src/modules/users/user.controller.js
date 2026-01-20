import { Router } from "express";
import { createOrUpdateUser, createUser, getUserByEmail, getUserByPK,} from "./user.services.js";
const userRouter = Router();




userRouter.post("/signup", createUser)
userRouter.put("/:id", createOrUpdateUser)
userRouter.get("/by-email", getUserByEmail)
userRouter.get("/:id", getUserByPK)

export default userRouter;