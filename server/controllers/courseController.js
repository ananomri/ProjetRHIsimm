import Course from '../models/Course.js';
import Department from '../models/Department.js';

// Add Course
export const addCourse = async (req, res) => {
  try {
    const { name, code, department, description, duration } = req.body;

    const requiredFields = [name, code, department, description, duration];
    if (requiredFields.includes(undefined)) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    const deptExists = await Department.findById(department);
    if (!deptExists) return res.status(404).json({ success: false, error: 'Department not found' });

    const existingCourse = await Course.findOne({ code });
    if (existingCourse) return res.status(400).json({ success: false, error: 'Course code already exists' });

    const newCourse = new Course({
      name,
      code,
      department,
      description,
      duration,
    });

    const validationError = newCourse.validateSync();
    if (validationError) {
      return res.status(400).json({ success: false, error: 'Course validation failed', details: validationError.errors });
    }

    await newCourse.save();
    return res.status(201).json({ success: true, message: 'Course created successfully', data: { courseId: newCourse._id } });

  } catch (err) {
    console.error('addCourse error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
};

// Get all courses
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('department', 'name'); // Populate department information
    return res.json({ success: true, courses });
  } catch (err) {
    console.error('getCourses error:', err);
    return res.status(500).json({ success: false, error: 'Failed to fetch courses' });
  }
};

// Get a single course
export const getCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id).populate('department', 'name');
    
    if (!course) return res.status(404).json({ success: false, error: 'Course not found' });
    return res.json({ success: true, course });
  } catch (err) {
    console.error('getCourse error:', err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

// Update course
export const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const course = await Course.findById(id);

    if (!course) return res.status(404).json({ success: false, error: 'Course not found' });

    // Validate department if changed
    if (updates.department && !(await Department.findById(updates.department))) {
      return res.status(400).json({ success: false, error: 'Department not found' });
    }

    // Update course fields
    Object.assign(course, updates);
    await course.save();

    return res.json({ success: true, message: 'Course updated successfully', course });
  } catch (err) {
    console.error('updateCourse error:', err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

// Delete course
export const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id);
    if (!course) return res.status(404).json({ success: false, error: 'Course not found' });

    await course.deleteOne();
    return res.json({ success: true, message: 'Course deleted successfully' });
  } catch (err) {
    console.error('deleteCourse error:', err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};
