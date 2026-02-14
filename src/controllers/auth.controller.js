// All Auth api logic will be here



const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")



/**
 *  /api/auth/register 
 *  -> Register Controller
 * 
 */

async function userRegisterController(req,res){
    const {email,name,password} = req.body

    const isExists = await userModel.findOne({
        email : email
    })

    if(isExists){
        return res.status(422).json({
            message: "Email Id is already exists",
            status: "failed"
        })
    }

    const user = await userModel.create({
        email,name,password
    })

    const token = jwt.sign(
        {userId : user._id},
        process.env.JWT_SECRET,
        {expiresIn : '3h'}
    );
    console.log(token)
    res.cookie("token",token)

    res.status(201).json({
        user:{
            userId : user._id,
            email: user.email,
            name: user.name
        },
        token
    })
}

/**
 *  -> Login Controller
 * /api/auth/login
 * 
 */

async function userLoginController(req,res){
    const {email,password} = req.body

    const user = await userModel.findOne({email}).select("+password")

    if(!user){
        return res.status(401).json({
            message: "Invalid Email or Password"
        })
    }

    const isValidPassword = await user.comparePassword("password");

    if(!isValidPassword){
        return res.status(401).json({
            message: "Invalid Password"
        })
    }

    const token = jwt.sign({
        userId : user._id
    },process.env.JWT_SECRET,
    { expiresIn : '3h'}
    )

    res.cookie("jwt_token",token)

    res.status(201).json({
        user: {
            userID : user._id,
            email : user.email,
            name: user.name
        }
    })


}


module.exports = {
    userRegisterController,
    userLoginController
}