import prisma from "../config/db.js"

export const createPost = async (req, res) => {
    console.log(`Create post!`, { data: req.body })
    const post = await prisma.post.create({ data: req.body })
    res.json({ message: `Post published!`, post })

}
export const getPost = async (req, res) => {
    const { id } = req.params
    const post = await prisma.post.findUnique({
        where: {
            id: Number(id)
        },
        select: {
            id:true,
            title:true,
            content:true,
            commentCount:true,
            authorId:true,
            user: {
                select: {
                    name: true,
                    email: true,
                    id: true

                }
            },
            comment: {
                select: {
                    content: true,
                    isEdited: true,
                    user: {
                        select: {

                            name: true,
                            id: true
                        }
                    }
                }

            }
        }
    })
    res.json({ message: `query success!`, post })

}