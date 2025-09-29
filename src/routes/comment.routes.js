import { Router } from "express";
import { createComment, getAllComments, updateComment } from "../controller/comment.controller.js";

const router = Router()

router.route(`/`).post(createComment).get(getAllComments)
router.route(`/:id`).patch(updateComment)


export default router