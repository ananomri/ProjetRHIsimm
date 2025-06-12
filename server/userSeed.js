import User from './models/User.js';
import bcrypt from 'bcryptjs';
import connectToDatabase from './db/db.js';
const userRegister = async ()=> {
    connectToDatabase();
    try{
        const hashedPassword = await bcrypt.hash("admin", 10);
       const newUser = new User({
        name:"admin",
        email:"admin@gmail.com",
        password:hashedPassword,
        role:"rh",
       })
       await newUser.save();
    }catch(error){
        console.log(error);
    }
}
userRegister();