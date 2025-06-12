// Unified controller for teacher management
import Teacher from '../models/Teacher.js';
import User from '../models/User.js';
import Department from '../models/Department.js';
import Course from '../models/Course.js';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import path from 'path';

// Multer config for profile image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/uploads'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

export const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif'];
    allowed.includes(file.mimetype) ? cb(null, true) : cb(new Error('Invalid file type'));
  },
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

// Add Teacher
export const addTeacher = async (req, res) => {
  try {
    console.log("REQ FILE", req.file);  // If using upload.single
    console.log("REQ BODY", req.body);

    const {
      name, email, password, role = 'teacher',
      teacherId, grade, anciennete = 0,
      specialite, department, taughtCourses = [],
      degrees = [], dob, gender
    } = req.body;

    const requiredFields = [name, email, password, teacherId, grade, specialite, department];
    if (requiredFields.includes(undefined)) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    const [existingEmail, existingTeacher, deptExists] = await Promise.all([
      User.findOne({ email }),
      Teacher.findOne({ teacherId }),
      Department.findById(department)
    ]);

    if (existingEmail) return res.status(400).json({ success: false, error: 'Email already exists' });
    if (existingTeacher) return res.status(400).json({ success: false, error: 'Teacher ID already exists' });
    if (!deptExists) return res.status(404).json({ success: false, error: 'Department not found' });

    if (taughtCourses.length) {
      const foundCourses = await Course.find({ _id: { $in: taughtCourses } });
      if (foundCourses.length !== taughtCourses.length)
        return res.status(400).json({ success: false, error: 'Invalid courses' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await new User({
      name,
      email,
      password: hashedPassword,
      role,
      profileImage: req.file ? `/uploads/${req.file.filename}` : ''
    }).save();

    const newTeacher = new Teacher({
      userId: newUser._id,
      teacherId,
      grade,
      anciennete,
      specialite,
      department,
      taughtCourses,
      degrees,
      dob,
      gender
    });

    const validationError = newTeacher.validateSync();
    if (validationError) {
      return res.status(400).json({ success: false, error: 'Teacher validation failed', details: validationError.errors });
    }

    await newTeacher.save();
    return res.status(201).json({ success: true, message: 'Teacher created successfully', data: { userId: newUser._id, teacherId } });

  } catch (err) {
    console.error('addTeacher error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
};

// Get all teachers
export const getTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find()
      .populate('userId', { password: 0 })
      .populate('department')
      .populate('taughtCourses');
    return res.json({ success: true, teachers });
  } catch (err) {
    console.error('getTeachers error:', err);
    return res.status(500).json({ success: false, error: 'Failed to fetch teachers' });
  }
};

// Get single teacher
export const getTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    let teacher = await Teacher.findById(id)
      .populate('userId', { password: 0 })
      .populate('department')
      .populate('taughtCourses');

    if (!teacher) {
      teacher = await Teacher.findOne({ userId: id })
        .populate('userId', { password: 0 })
        .populate('department')
        .populate('taughtCourses');
    }

    if (!teacher) return res.status(404).json({ success: false, error: 'Teacher not found' });
    return res.json({ success: true, teacher });
  } catch (err) {
    console.error('getTeacher error:', err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

// Update teacher
export const updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const teacher = await Teacher.findById(id);
    if (!teacher) return res.status(404).json({ success: false, error: 'Teacher not found' });

    const user = await User.findById(teacher.userId);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    // Update user
    if (updates.name) user.name = updates.name;
    if (updates.email) user.email = updates.email;
    if (req.file) user.profileImage = `/uploads/${req.file.filename}`;
    await user.save();

    // Validate department if changed
    if (updates.department && !(await Department.findById(updates.department))) {
      return res.status(400).json({ success: false, error: 'Department not found' });
    }

    // Update teacher fields
    Object.assign(teacher, updates);
    await teacher.save();
    return res.json({ success: true, message: 'Teacher updated' });

  } catch (err) {
    console.error('updateTeacher error:', err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

// Delete teacher
export const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const teacher = await Teacher.findById(id);
    if (!teacher) return res.status(404).json({ success: false, error: 'Not found' });
    await User.findByIdAndDelete(teacher.userId);
    await teacher.deleteOne();
    return res.json({ success: true, message: 'Teacher Deleted !' });
  } catch (err) {
    console.error('deleteTeacher error:', err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};
