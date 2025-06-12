import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/authContext';
import DashboardCard from './DashboardCard';
import AttendanceSummaryChart from './AttendanceSummaryChart';
import LeaveRequestList from './LeaveRequestList';
import { Calendar, Users, FileText, Briefcase } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({
    attendance: { present: 0, absent: 0, late: 0, total: 0 },
    leaves: [],
    teachers: 0,
    documents: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setTimeout(() => {
        setData({
          attendance: { present: 46, absent: 4, late: 10, total: 60 },
          leaves: [
            {
              id: 2,
              name: 'ghonwa omri',
              department: 'Mathematique',
              dates: '15/05/2025 to 20/05/2025',
              status: 'pending'
            },
            {
              id: 1,
              name: 'salah2 ali',
              department: 'Mathematique',
              dates: '18/04/2025 to 26/04/2025',
              status: 'pending'
            }
          
          ],
          teachers: 24,
          documents: 5
        });
        setIsLoading(false);
      }, 1000);
    };
    fetchData();
  }, []);

  if (isLoading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-600"></div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard 
          icon={<Calendar className="h-6 w-6 text-white"/>} 
          title="Present Today" 
          value={`${data.attendance.present}/${data.attendance.total}`}
        />
        <DashboardCard
          icon={<Briefcase className="h-6 w-6 text-white"/>}
          title="Pending Leaves"
          value={data.leaves.length.toString()}
        />
        <DashboardCard
          icon={<Users className="h-6 w-6 text-white"/>}
          title="Total Teachers"
          value={data.teachers.toString()}
        />
        <DashboardCard
          icon={<FileText className="h-6 w-6 text-white"/>}
          title="Documents"
          value={data.documents.toString()}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold mb-4">Attendance Summary</h3>
          <AttendanceSummaryChart data={data.attendance}/>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-card">
          <h3 className="text-lg font-semibold mb-4">Recent Leave Requests</h3>
          <LeaveRequestList leaves={data.leaves}/>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;