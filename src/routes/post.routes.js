import { Router } from "express";
import { createPost, getPost } from "../controller/post.controller.js";

const router = Router()

router.route(`/`).post(createPost)
router.route(`/:id`).get(getPost)


export default router