import { Router } from "express";

import userRoute from "./user.routes.js"
import commentRouter from "./comment.routes.js"
import postRouter from "./post.routes.js"

const router = Router()


router.use(`/user`,userRoute)
router.use(`/post`,postRouter)
router.use(`/comment`,commentRouter)

export default router