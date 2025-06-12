import React, { useState } from 'react';
import { useAuth } from '../../context/authContext.jsx';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Add = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Ensure user is authenticated
    if (!user) {
        console.error("User is not authenticated");
        return null; // Or redirect to login page
    }

    // Initialize leave state with default values
    const [leave, setLeave] = useState({
        userId: user._id,
        leaveType: "",
        startDate: "",
        endDate: "",
        reason: "",
    });

    // State for error handling and loading
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setLeave((prev) => ({ ...prev, [name]: value }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            console.log("Sending request with token:", localStorage.getItem('token')); // Add this
        console.log("Request payload:", {
            userId: user._id,
            leaveType: leave.leaveType,
            startDate: leave.startDate,
            endDate: leave.endDate,
            reason: leave.reason
        }); // Add this
          const response = await axios.post(
            'http://localhost:3100/api/leave/add', 
            {
              userId: user._id,
              leaveType: leave.leaveType,
              startDate: leave.startDate,
              endDate: leave.endDate,
              reason: leave.reason
            },
            {
              headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
              }
            }
          );
      
          if (response.data.success) {
            navigate('/employee-dashboard/leaves');
          }
        } catch (error) {
          console.error('Submission error:', error);
          setError(error.response?.data?.error || 'Failed to submit leave request');
        } finally {
          setLoading(false);
        }
      };

    return (
        <div className='max-w-4xl mx-auto p-8 bg-white rounded-md shadow-md'>
            <h2 className='text-2xl font-bold mb-6'>Request for Leave</h2>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className='flex flex-col space-y-6'>
                    {/* Leave Type */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Leave Type
                        </label>
                        <select
    name="leaveType"
    value={leave.leaveType}
    onChange={handleChange}
    className='mt-1 p-2 block w-full border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500'
    required
>
    <option value="">Select Leave Type</option>
    <option value="Sick Leave">Sick Leave</option>
    <option value="Annual Leave">Annual Leave</option>
    <option value="Casual Leave">Casual Leave</option>
    <option value="Maternity Leave">Maternity Leave</option>
    <option value="Paternity Leave">Paternity Leave</option>
    <option value="Unpaid Leave">Unpaid Leave</option>
</select>
                    </div>

                    {/* Date Range */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700'>From Date</label>
                            <input
                                type="date"
                                name="startDate"
                                value={leave.startDate}
                                onChange={handleChange}
                                className="mt-1 p-2 block w-full border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                                required
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-700'>To Date</label>
                            <input
                                type="date"
                                name="endDate"
                                value={leave.endDate}
                                onChange={handleChange}
                                className="mt-1 p-2 block w-full border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                                required
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>Description</label>
                        <textarea
                            name="reason"
                            value={leave.reason}
                            rows={4}
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500'
                            placeholder="Enter reason for leave..."
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className='mt-2'>
                        <button
                            type="submit"
                            disabled={loading}
                            className='w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors'
                            aria-label="Submit Leave Request"
                        >
                            {loading ? "Submitting..." : "Submit Leave Request"}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Add;