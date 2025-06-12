import express from 'express'
import cors from 'cors'
import authRouter from './routes/auth.js'
import departmentRouter from './routes/department.js'
import employeeRouter from './routes/employee.js'
import connectToDatabase from './db/db.js'
import  leaveRouter from './routes/leave.js'
import settingRouter from './routes/setting.js'
import attendanceRouter from './routes/attendance.js'
import teacherRoutes from './routes/teacher.js'
import courseRouter from './routes/course.js'
import dotenv from 'dotenv';

dotenv.config();
connectToDatabase();
const app = express();
app.use(cors());
app.use(express.json())
app.use(express.static('public/uploads'))
app.use('/api/auth', authRouter)
app.use('/api/department', departmentRouter)
app.use('/api/employee', employeeRouter)
app.use('/api/leave', leaveRouter)
app.use('/api/teachers',teacherRoutes)
app.use('/api/courses',courseRouter)
app.use('/api/setting', settingRouter)
app.use('/api/attendance', attendanceRouter)
// Serve uploaded images
app.use('/uploads', express.static('public/uploads'));
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
});