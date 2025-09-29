import prisma from "../config/db.js"

export const createUser = async (req, res) => {
    console.log(`Registering user!`, { data: req.body })
    const user = await prisma.user.create({data:req.body})
    res.json({ message: `User registered!`, user })

}