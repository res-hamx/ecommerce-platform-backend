const prisma = require('../lib/prisma');
const bcrypt = require('bcrypt');

const register = async (req,res) => {
    const { name, email, password } = req.body;
    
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

    const user = await prisma.user.create({
        data:{
            username: name,
            email,
            password: hashedPassword
        }
    });

    return res.status(201).json({
        message:"User Registered Successfully"
    });
}