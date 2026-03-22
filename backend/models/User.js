const mongoose = require("mongoose")

const bcrypt = require("bcrypt")

const userSchema = new mongoose.Schema({
    fullName :{
        type : String,
        required:[true,"please enter full name"],
        minlength :[2,"atleast 2 char required"]
    },
    email:{
        type:String,
        required:[true,"pls enter a valid email"],
        unique:[true,"this email already exist"]
    },
    password:{
         type:String,
        required:[true,"pls enter a valid password"],

    },
   role:{
         type:String,
        enum:["admin","user","seller"],
        default:"user"

    },
    status:{
        type:Boolean,
        default:true
    }

});

userSchema.pre('save',async function(next){
    if(!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password,10)
   

})

const User = mongoose.model('user',userSchema);
module.exports = User;