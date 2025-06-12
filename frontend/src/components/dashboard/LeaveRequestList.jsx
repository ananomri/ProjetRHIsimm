import React from 'react';

const LeaveRequestList = ({ leaves }) => {
  return (
    <div className="space-y-4">
      {leaves.map(leave => (
        <div key={leave.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <h4 className="font-medium">{leave.name}</h4>
            <p className="text-sm text-gray-600">{leave.department}</p>
            <p className="text-sm text-gray-500">{leave.dates}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm ${
            leave.status === 'approved' ? 'bg-green-600' :
            leave.status === 'pending' ? 'bg-yellow-600' :
            'bg-red-600'
          } text-white`}>
            {leave.status}
          </span>
        </div>
      ))}
    </div>
  );
};

export default LeaveRequestList;