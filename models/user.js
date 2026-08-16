import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true, "Name is required"],
        trim:true,
        minlength:[2, "Name must be at least 2 characters long"],
        maxlength:[50, "Name can have at most 50 characters"]
    },
    email:{
        type:String,
        required:[true, "Email is required"],
        trim:true,
        lowercase:true,
        unique:true,
        match:[/^\S+@\S+.\S+$/, "Please enter a valid email"]
    },
    age:{
        type:Number,
        required:[true, "Age is required"],
        min:[18, "Age must be greater than or equal to 18"],
        max:[100, "Age must be less than or equal to 100"]
    },
    city:{
        type:String,
        required:[true, "City name is required"],
        trim:true,
        minlength:[3, "City name must have at least 3 characters"],
        maxlength:[50, "City name must be 50 characters long"]
    }
}, {
    timestamp:true
});

const User = mongoose.model("Users", userSchema);

export default User;