
import express from "express";
import { checkConnectionDB, checkSyncDB } from "./DB/connectionDB.js";
import userRouter from "./modules/users/user.controller.js";
import postsRouter from "./modules/posts/posts.controller.js";
import commentsRouter from "./modules/comments/comments.controller.js";
const app = express()
const port = 3000



const bootstrap=()=>{
    
app.use(express.json()) 

checkConnectionDB()
checkSyncDB()

app.use("/users", userRouter)
app.use("/posts", postsRouter)
app.use("/comments", commentsRouter)


app.get('/', (req, res) => res.status(200).json({message: "Hello World!"}))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))

app.use("{/*demo}", (req, res) => {
    res.status(404).json({message: `404 url ${req.originalUrl} not found`})

});
}

export default bootstrap;