import Attendance from "../models/Attendance.js"
import Employee from "../models/Employee.js"
const getAttendance = async(req ,res)=>{
    try{
const date= new Date().toISOString().split("T")[0]


const  attendance = await Attendance.find({date}).populate({
    path: 'employeeId',
    populate:[
        "department",
        "userId"
    ]
})
res.status(200).json({success:true,attendance})

}catch(error){
    res.status(500).json({success:false, message:error.message})
}
}

const updateAttendance = async(req,res)=>{
    try{
const {employeeId} = req.params
const {status} = req.body
const date= new Date().toISOString().split("T")[0]
const employee =await Employee.findOne({employeeId})
const attendance = await Attendance.findOneAndUpdate({employeeId: employee._id,date},{status},{new:true})
res.status(200).json({success:true, attendance}) // Ajoutez cette ligne

    }catch(error){
        res.status(500).json({success:false, message:error.message})
    }
}
 
const attendanceReport = async (req, res) => {
    try {
      const { date = new Date().toISOString().split("T")[0], limit, skip } = req.query;
      const parsedLimit = parseInt(limit) || 3;  // Default to 3 if limit is not provided
      const parsedSkip = parseInt(skip) || 0;  // Default to 0 if skip is not provided
  
      // Fetch attendance data from the database
      const attendanceData = await Attendance.find({ date })
        .skip(parsedSkip)
        .limit(parsedLimit)
        .populate({
          path: 'employeeId',
          populate: ['department', 'userId'],
        });
  
      // Check if attendance data exists
      if (!attendanceData || attendanceData.length === 0) {
        return res.status(404).json({ success: false, message: 'No attendance records found' });
      }
  
      // Filter out any attendance without dep_name and process valid records
      const report = attendanceData
        .filter((attendance) => attendance.employeeId?.department)  // Check if department exists
        .map((attendance) => {
          const employee = attendance.employeeId;
          return {
            dep_name: employee.department ? employee.department.name : 'Unknown',  // Handle missing department name
            date: attendance.date,
            status: attendance.status,
            employeeName: employee.userId ? `${employee.userId.firstName} ${employee.userId.lastName}` : 'Unknown',  // Handle missing user
          };
        });
  
      // Respond with the processed report
      return res.status(200).json({ success: true, report });
    } catch (error) {
      console.error('Error fetching attendance report:', error);
      return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  };
  
  
 
export {getAttendance ,updateAttendance,attendanceReport}