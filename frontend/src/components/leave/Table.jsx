import React, { useEffect } from 'react';
import DataTable from 'react-data-table-component';
import { useState } from 'react';
import { columns } from '../../utils/LeaveHelper';
import axios from 'axios';
import { LeaveButtons } from '../../utils/LeaveHelper';
import { jsPDF } from 'jspdf'; // Import jsPDF
import autoTable from 'jspdf-autotable';
const Table = () => {
  const [leaves, setLeaves] = useState(null);
  const [filteredLeaves, setfilteredLeaves] = useState(null);

  const fetchLeaves = async () => {
    try {
      const response = await axios.get('http://localhost:3100/api/leave', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (response.data.success) {
        let sno = 1;
        const data = response.data.leaves.map((leave) => ({
          _id: leave._id,
          sno: sno++,
          employeeId: leave.employeeId.employeeId,
          name: leave.employeeId.userId.name,
          leaveType: leave.leaveType,
          department: leave.employeeId.department.dep_name,
          days:
            new Date(leave.endDate).getDate() -
            new Date(leave.startDate).getDate(),
          status: leave.status,
          action: <LeaveButtons Id={leave._id} />,
        }));

        setLeaves(data);
        setfilteredLeaves(data);
      }
    } catch (error) {
      console.error("Error fetching employees:", error);
      if (error.response) {
        alert(error.response.data.error || "Failed to fetch employees");
      } else {
        alert("Network error. Please try again.");
      }
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const filterByInput = (e) => {
    const keyword = e.target.value.toLowerCase();

    const data = leaves.filter((leave) => {
      const name = leave.name.toLowerCase();
      const department =
        leave.employeeId?.department?.dep_name?.toLowerCase() || '';
      const leaveType = leave.leaveType?.toLowerCase() || '';
      const reason = leave.reason?.toLowerCase() || '';
      const status = leave.status?.toLowerCase() || '';
      const empId = leave.employeeId.toLowerCase() || '';

      return (
        name.includes(keyword) ||
        empId.includes(keyword) ||
        department.includes(keyword) ||
        leaveType.includes(keyword) ||
        reason.includes(keyword) ||
        status.includes(keyword)
      );
    });

    setfilteredLeaves(data);
  };

  const filterByButton = (status) => {
    const data = leaves.filter(
      (leave) =>
        leave.status.toLowerCase().includes(status.toLowerCase())
    );
    setfilteredLeaves(data);
  };

  // Generate PDF function
  const generatePDF = () => {
    try {
      const doc = new jsPDF();
      
      // Add title
      doc.text('Leaves Report', 14, 16);
      
      // Prepare table data
      const headers = [
        'S.No',
        'Employee ID',
        'Name',
        'Department',
        'Leave Type',
        'Days',
        'Status'
      ];
      
      const tableData = filteredLeaves.map(leave => [
        leave.sno,
        leave.employeeId,
        leave.name,
        leave.department,
        leave.leaveType,
        leave.days,
        leave.status
      ]);
      
      // Generate the table
      autoTable(doc, {
        head: [headers],
        body: tableData,
        startY: 20,
        theme: 'grid',
        styles: {
          fontSize: 8,
          cellPadding: 2,
        },
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: 'bold'
        }
      });
      
      doc.save('leaves-report.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };
  
  

  return (
    <>
      {filteredLeaves ? (
        <div className="p-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold">Manage Leaves</h3>
          </div>
          <div className="flex justify-between items-center">
            <input
              type="text"
              placeholder="Search "
              onChange={filterByInput}
              className="px-4 py-0.5 border"
            />
            <div className="space-x-3">
              <button
                className="px-2 py-1 bg-teal-600 text-white hover:bg-teal-700"
                onClick={() => filterByButton("Pending")}
              >
                Pending
              </button>
              <button
                className="px-2 py-1 bg-teal-600 text-white hover:bg-teal-700"
                onClick={() => filterByButton("Approved")}
              >
                Approved
              </button>
              <button
                className="px-2 py-1 bg-teal-600 text-white hover:bg-teal-700"
                onClick={() => filterByButton("Rejected")}
              >
                Rejected
              </button>
            </div>
          </div>
          <div className="mt-3">
            <button
              onClick={generatePDF}
              className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 mb-4"
            >
              Download PDF
            </button>
            <DataTable
              columns={columns}
              data={filteredLeaves}
              pagination
              id="leaves-table" // Add id to the table for PDF generation
            />
          </div>
        </div>
      ) : (
        <div>Loading....</div>
      )}
    </>
  );
};

export default Table;
