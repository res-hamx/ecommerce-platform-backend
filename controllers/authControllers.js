const prisma = require('../lib/prisma');
const bcrypt = require('bcrypt');
const asyncHandler = require('../middlewares/asyncHandler')

const register = async (req,res) => {
    const { username, email, password } = req.body;
    
    const existingUser = await prisma.user.findUnique({
        where:{
            email
        }
    });
    
    if(existingUser){
        return res.status(400).json({
            message:"User Exits Already, Please Proceed to Login"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
        data:{
            username,
            email,
            password: hashedPassword
        }
    });

    return res.status(201).json({
        message:"User Registered Successfully"
    });
}