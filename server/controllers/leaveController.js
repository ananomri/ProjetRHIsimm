import Leave from "../models/Leave.js";
import Employee from "../models/Employee.js";
const addLeave = async (req, res) => {
  try {
    const { userId, leaveType, startDate, endDate, reason } = req.body;

    // Validate required fields
    if (!userId || !leaveType || !startDate || !endDate || !reason) {
      return res
        .status(400)
        .json({ success: false, error: "All fields are required" });
    }

    // Check if dates are valid
    if (new Date(startDate) > new Date(endDate)) {
      return res
        .status(400)
        .json({ success: false, error: "End date must be after start date" });
    }

    const employee = await Employee.findOne({ userId });

    if (!employee) {
      return res
        .status(404)
        .json({ success: false, error: "Employee not found" });
    }

    const newLeave = new Leave({
      employeeId: employee._id,
      leaveType,
      startDate,
      endDate,
      reason,
    });

    await newLeave.save();
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Leave add error:", error.message);
    return res
      .status(500)
      .json({
        success: false,
        error: "Server error while processing leave request",
      });
  }
};
const getLeave = async (req, res) => {
  try {
    const { id } = req.params;
    let leaves = await Leave.find({employeeId: id})
    if (!leaves || leaves.length === 0) {
        const employee = await Employee.findOne({ userId: id });
         leaves = await Leave.find({ employeeId: employee._id });    
    }
    return res.status(200).json({ success: true, leaves });
  } catch (error) {
    console.log(error.message);
    return res
      .status(500)
      .json({
        success: false,
        error: "Server error while processing leave request",
      });
  }
};
const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().populate({
      path: "employeeId",
      populate: [
        { path: "department", select: "dep_name" },
        {
          path: "userId",
          select: "name",
        },
      ],
    });
    return res.status(200).json({ success: true, leaves });
  } catch (error) {
    console.log(error.message);
    return res
      .status(500)
      .json({
        success: false,
        error: "Server error while processing leave request",
      });
  }
};
const getLeaveDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const leave = await Leave.findById({ _id: id }).populate({
      path: "employeeId",
      populate: [
        { path: "department", select: "dep_name" },
        {
          path: "userId",
          select: "name profileImage",
        },
      ],
    });
    return res.status(200).json({ success: true, leave });
  } catch (error) {
    console.log(error.message);
    return res
      .status(500)
      .json({
        success: false,
        error: "Server error while processing leave request",
      });
  }
};
const updateLeave = async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
   
      console.log("📥 Received request to update leave");
      console.log("🆔 Leave ID:", id);
      console.log("📌 New status:", status);
      // 1. Find and update the leave
      const leave = await Leave.findByIdAndUpdate(
        id,
        { status, updatedAt: Date.now() },
        { new: true }
      ).populate({
        path: 'employeeId',
        populate: [
          { path: 'userId' },      // Populate the user details
          { path: 'department' }   // Populate the department
        ]
      });
  
      // 2. Check if leave exists
      if (!leave) {
        return res.status(404).json({ success: false, error: "Leave not found" });
      }
  
      // 3. Check if employee exists (NEW CHECK)
      if (!leave.employeeId) {
        return res.status(400).json({ 
          success: false, 
          error: "Employee not found for this leave request" 
        });
      }
  
      // 4. Success response
      return res.status(200).json({ success: true, leave });
  
    } catch (error) {
      console.error("❌ Error in updateLeave:", error);
      return res.status(500).json({ 
        success: false, 
        error: "Server error while updating leave" 
      });
    }
  };
  

export { addLeave, getLeave, getLeaves, getLeaveDetail, updateLeave };
