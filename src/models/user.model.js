// Define the UserSchema 

const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
        email: {
                type: String,
                required: [true,"Email Address is required to register an account"],
                unique: [true,"Email Address already exists"],
                trim: true,
                lowercase: true,
                match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Invalid Email Address"]
        },
        name : {
                type: String,
                required: [true,"Name is required to create an account"]
        },
        password: {
                type: String,
                required: [true,"Password is required to create an account"],
                minlength: [2,"Password should contain more than 2 characters"]
        }
        },
        {
                timestamps: true
})


const userModel = mongoose.model("users",userSchema)


module.exports = userModel










/**
*   During registration → it hashes user-entered password.

    During update → it hashes the already stored DB password (hashed password).

    And that causes:

    hash(hash(password))
 * 

    userSchema.pre(This is middleware or hook in mongodb)
    Run this function BEFORE saving document"


        User sends → "123456"
            ↓
    Controller creates document
            ↓
    Document in memory has password = "123456"
            ↓
    pre("save") runs
            ↓
    bcrypt.hash("123456")
            ↓
    this.password replaced with hash
            ↓
    Mongoose saves document to DB

 */

