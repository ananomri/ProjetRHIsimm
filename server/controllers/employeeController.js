import Employee from '../models/Employee.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import path from 'path';
import Department from '../models/Department.js';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only JPEG, PNG, and GIF are allowed.'));
        }
    },
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

const addEmployee = async (req, res) => {
    try {
        const {
            name,
            employeeId,
            email,
            dob,
            gender,
            maritalStatus,
            handicapStatus,
            designation,
            department,
            salary,
            password,
            role,
        } = req.body;

        // Early validation moved inside the function
        if (!name || !email || !password || !role || !employeeId) {
            return res.status(400).json({ success: false, error: "Missing required fields" });
        }

        // Validate department exists
        if (department) {
            const deptExists = await Department.findById(department);
            if (!deptExists) {
                return res.status(400).json({ success: false, error: "Department not found" });
            }
        }

        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ success: false, error: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role,
            profileImage: req.file ? req.file.filename : ""
        });

        const savedUser = await newUser.save();

        const validStatuses = ['none', 'physical', 'visual', 'hearing', 'mental', 'other'];
        const normalizedHandicap = String(handicapStatus || 'none').trim().toLowerCase();

        if (!validStatuses.includes(normalizedHandicap)) {
            // Delete the user if handicap status is invalid
            await User.findByIdAndDelete(savedUser._id);
            return res.status(400).json({
                success: false,
                error: `Invalid handicap status. Valid values are: ${validStatuses.join(', ')}`,
                received: handicapStatus
            });
        }

        const newEmployee = new Employee({
            userId: savedUser._id,
            employeeId,
            dob,
            gender,
            maritalStatus,
            handicapStatus: normalizedHandicap,
            designation,
            department,
            salary,
        });

        await newEmployee.save();
        return res.status(201).json({ success: true, message: "Employee created successfully" });

    } catch (error) {
        console.error("Error in addEmployee:", error);
        return res.status(500).json({ success: false, error: "Internal server error" });
    }
};

const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find()
            .populate("userId", { password: 0 })
            .populate("department");

        return res.status(200).json({
            success: true,
            employees
        });
    } catch (error) {
        console.error("Error in getEmployees:", error);
        return res.status(500).json({
            success: false,
            error: "Failed to fetch employees"
        });
    }
};

const getEmployee = async (req, res) => {
    const { id } = req.params;
    try {
        let employee = await Employee.findById(id)
            .populate("userId", { password: 0 })
            .populate("department");

        if (!employee) {
            employee = await Employee.findOne({ userId: id })
                .populate("userId", { password: 0 })
                .populate("department");
        }

        if (!employee) {
            return res.status(404).json({
                success: false,
                error: "Employee not found"
            });
        }

        return res.status(200).json({
            success: true,
            employee
        });
    } catch (error) {
        console.error("Error in getEmployee:", error);
        return res.status(500).json({
            success: false,
            error: "Failed to fetch employee details"
        });
    }
};

const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            name,
            maritalStatus,
            handicapStatus,
            designation,
            department,
            salary,
        } = req.body;

        const employee = await Employee.findById(id);
        if (!employee) {
            return res.status(404).json({ success: false, error: "Employee not found" });
        }

        // Validate department if it's being updated
        if (department) {
            const deptExists = await Department.findById(department);
            if (!deptExists) {
                return res.status(400).json({ success: false, error: "Department not found" });
            }
        }

        const user = await User.findById(employee.userId);
        if (!user) {
            return res.status(404).json({ success: false, error: "User not found" });
        }

        // Update user
        if (name) user.name = name;
        if (req.file) user.profileImage = req.file.filename;
        await user.save();

        // Update employee
        if (maritalStatus) employee.maritalStatus = maritalStatus;
        if (handicapStatus) employee.handicapStatus = handicapStatus;
        if (designation) employee.designation = designation;
        if (department) employee.department = department;
        if (salary) employee.salary = salary;
        await employee.save();

        return res.status(200).json({ success: true, message: "Employee updated successfully" });

    } catch (error) {
        console.error("Error in updateEmployee:", error);
        return res.status(500).json({ success: false, error: "Failed to update employee" });
    }
};

const fetchEmployeesByDepId = async (req, res) => {
    const { id } = req.params;
    try {
        // Verify department exists first
        const department = await Department.findById(id);
        if (!department) {
            return res.status(404).json({
                success: false,
                error: "Department not found"
            });
        }

        const employees = await Employee.find({ department: id })
            .populate("userId", { password: 0 })
            .populate("department");

        return res.status(200).json({
            success: true,
            employees
        });
    } catch (error) {
        console.error("Error in fetchEmployeesByDepId:", error);
        return res.status(500).json({
            success: false,
            error: "Failed to fetch department employees"
        });
    }
};

export { addEmployee, upload, getEmployees, getEmployee, updateEmployee, fetchEmployeesByDepId };