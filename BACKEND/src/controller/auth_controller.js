const authModel = require("../model/auth_model");
const bltModel = require("../model/blackListToken_model")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
    const { username, email, password } = req.body;
    try {
        //all field should be field
        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Enter all fields...."
            })
        }

        // email/username Check
        const isUserAlreadyExist = await authModel.findOne({
            $or: [{ email }, { username }]
        })
        if (isUserAlreadyExist) {
            return res.status(400).json({
                message: "username or password already exist....."
            })
        }
        // password hash
        const passwordHash = await bcrypt.hash(password, 10);

        const user = await authModel.create({
            username,
            email,
            password: passwordHash
        })

        const genToken = await jwt.sign({
            id: user._id,
            email: user.email,
            username: user.username
        }, process.env.AUTH_JWT, { expiresIn: "1d" });

        await res.cookie("authToken", genToken);

        res.status(200).json({
            message: "User register successfully.....",
            userInfo: {
                id: user._id,
                email: user.email,
                username: user.username
            },
            token: genToken
        })
    }
    catch (err) {
        console.log(`User register failed..... Message: ${err}`)
    }

}

async function loginUser(req, res) {
    const { email, password } = req.body;
    try {

        //all field should be field
        if (!email || !password) {
            return res.status(400).json({
                message: "Enter all fields...."
            })
        }

        // email Check
        const user = await authModel.findOne({email})

        if (!user) {
            return res.status(400).json({
                message: "username or password invalid....."
            })
        }

        // password Check
        const isPassValid = await bcrypt.compare(password, user.password)
        if (!isPassValid) {
            return res.status(400).json({
                message: "username or password invalid....."
            })
        }

        // token create
        const genToken = await jwt.sign({
            id: user._id,
            email: user.email,
        }, process.env.AUTH_JWT ,{expiresIn: "1d"})

        await res.cookie("authToken", genToken)

        res.status(200).json({
            message: "User login successfully.....",
            userInfo: {
                id: user._id,
                email: user.email,
            },
            token: genToken
        })


    } catch (err) {
        console.log(`User login failed..... Message: ${err}`)
    }

}

async function logoutUser(req, res) {
    const {authToken} = req.cookies;
    try{
        if(!authToken){
            return res.status(400).json({
                message:"Token not found..."
            })
        }
        await bltModel.create({authToken});
        await res.clearCookie("authToken");
    
        res.status(200).json({
            message:"Token cleared...."
        })
    }
    catch(err){
        console.log(`Token not cleared ${err}`)
    }
}

async function userInfo(req, res){
    const {id}  = req.user;
    const user =  await authModel.findById(id);
    res.status(200).json({
        message: "UserInfo received....",
        userInfo:{
            id: user._id,
            email: user.email,
            username: user.username
        }
    })

}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    userInfo
}