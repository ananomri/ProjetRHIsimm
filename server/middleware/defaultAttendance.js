/*import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";
const defaultAttendance = async(req , res ,next) => {
try{
const date = new Date().toISOString().split('T')[0];
const existingAttendance = await Attendance.findOne({date});
if(!existingAttendance){
    const employees= await Employee.find({});
    const attendance = employees.map(employee =>({date,employeeId:employee._id,status:null}))
    await Attendance.insertMany(attendance)
}
next()
}catch(error){
  res.status(500).json({success: false , error:error})
}
}
export default defaultAttendance;*/
import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

const defaultAttendance = async(req, res, next) => {
    try {
        const date = req.query.date || new Date().toISOString().split('T')[0];
        
        // Vérifier s'il y a des enregistrements pour cette date
        const count = await Attendance.countDocuments({date});
        
        if(count === 0) {
            const employees = await Employee.find({});
            const attendanceRecords = employees.map(employee => ({
                date,
                employeeId: employee._id,
                status: null
            }));
            
            await Attendance.insertMany(attendanceRecords);
        }
        
        next();
    } catch(error) {
        res.status(500).json({success: false, error: error.message});
    }
}

export default defaultAttendance;