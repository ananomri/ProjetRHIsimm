import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const AttendanceSummaryChart = ({ data }) => {
  const chartData = [
    { name: 'Present', value: data.present, fill: '#047857' },
    { name: 'Absent', value: data.absent, fill: '#dc2626' },
    { name: 'Late', value: data.late, fill: '#d97706' }
  ];

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#047857" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AttendanceSummaryChart;