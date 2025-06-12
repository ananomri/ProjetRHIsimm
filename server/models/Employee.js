import mongoose from "mongoose";
import { Schema } from "mongoose";
import Attendance from "./Attendance.js";
const employeeSchema = new Schema({
    userId:{type:Schema.Types.ObjectId,ref:"User",required:true},
    employeeId:{type:String,required:true,unique:true},
    dob:{type:Date,required:true}, 
    gender:{type:String,required:true},
    maritalStatus:{type:String,required:true},
    handicapStatus:{type:String,required:true,enum: ['none', 'physical', 'visual', 'hearing','mental', 'other']},
    designation:{type:String,required:true},
    department:{type:Schema.Types.ObjectId,ref:"Department",required:true},
    salary:{type:Number,required:true},
    createdAt:{type:Date,default:Date.now},
    updatedAt:{type:Date,default:Date.now} 
    
});
employeeSchema.pre('remove', async function(next) {
    await Attendance.deleteMany({ employeeId: this._id });
    next();
});

const Employee = mongoose.model("Employee", employeeSchema);
export default Employee;