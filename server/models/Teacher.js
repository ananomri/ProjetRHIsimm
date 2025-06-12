import mongoose from "mongoose";
import { Schema } from "mongoose";

const teacherSchema = new Schema({
    // Reference to User (same as in Employee)
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    
    // Unique identifier (e.g., employee ID)
    teacherId: { type: String, required: true, unique: true },
    
    // Academic career
    grade: {
        type: String,
        required: true,
        enum: [
            'Assistant', 
            'Senior Assistant', 
            'Associate Professor', 
            'Professor', 
            'Emeritus Professor'
        ]
    },
    anciennete: { type: Number, default: 0 }, // In years
    specialite: { type: String, required: true },
    
    // Assignment
    department: { type: Schema.Types.ObjectId, ref: "Department", required: true },
    taughtCourses: [{ 
        type: Schema.Types.ObjectId, 
        ref: "Course" 
    }],
    
    // Degrees (simplified)
    degrees: [{
        title: { type: String, required: true },
        graduationYear: Number
    }],
    
    // Timestamps
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

const Teacher = mongoose.model("Teacher", teacherSchema);
export default Teacher;