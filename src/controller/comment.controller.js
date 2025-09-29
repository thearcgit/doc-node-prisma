import prisma from "../config/db.js"

export const createComment = async (req, res) => {
    // console.log(`Registering user!`, { data: req.body })
    const {content,authorId,postId} = req.body
    const data = {
        content,
        authorId:Number(authorId),
        postId:Number(postId)
    }
    const comment = await prisma.comment.create({data})
    res.json({ message: `Comment posted successfully!`, comment })

}


export const getAllComments = async (req, res) => {
    // console.log(`Registering user!`, { data: req.body })
    // const {content,authorId,postId} = req.body
    // const data = {
    //     content,
    //     authorId:Number(authorId),
    //     postId:Number(postId)
    // }
    const comment = await prisma.comment.findMany({
        select:{
            id:true,
            // title:true,
            content:true,
            user:{
                select:{
                    id:true,
                    name:true,

                }
            },
            post:{
                select:{
                    id:true,
                    title:true,
                    content:true,
                    user:{
                        select:{
                            id:true,
                            name:true
                        }
                    }

                }
            }
        }
    })
    res.json({ message: `All comments successfully!`, comment })

}


export const updateComment = async (req, res) => {
    // console.log(`Registering user!`, { data: req.body })
    const {id} = req.params
     const {content,authorId,postId} = req.body
    const data = {
        content,
        // authorId:Number(authorId),
        // postId:Number(postId),
        isEdited : true
    }

    // console.log('type of id',typeof id)
    const comment = await prisma.comment.update({
        where:{id:Number(id)},
        data
    })
    res.json({ message: `Comment updated successfully!`, comment })

}