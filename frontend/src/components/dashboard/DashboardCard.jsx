import React from 'react';

const DashboardCard = ({ icon, title, value }) => {
  return (
    <div className="bg-teal-600 text-white rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-sm mt-1">{title}</p>
        </div>
        <div className="bg-teal-700 p-3 rounded-full">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;