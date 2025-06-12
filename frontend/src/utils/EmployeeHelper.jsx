import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export const columns =[
    {
        name: "S No",
        selector: (row)=> row.sno,
width:"70px",
    },
    {
        name: "Name ",
        selector: (row)=> row.name,
        sortable:true,
        width:"100px",

    },
    {
        name: "Image ",
        selector: (row)=> row.profileImage,
        width:"90px",

     
    },
    {
        name: "Department ",
        selector: (row)=> row.dep_name,
        width:"120px",

    },
    {
        name: "DOB ",
        selector: (row)=> row.dob,
        sortable:true,
        width:"130px",

    },
    {
        name: "Disability Status",
        selector: row => row.handicap,
        width: "150px",
        sortable: true,
        cell: row => (
          <span className={getHandicapStyle(row._handicapRaw)}>
            {row.handicap}
          </span>
        ),
        // Proper sorting using raw value
        sortFunction: (a, b) => (a._handicapRaw || '').localeCompare(b._handicapRaw || '')
      },

    {
        name: "email ",
        selector: (row)=> row.email,
        sortable:true,
        width:"150px",
    },
    {
        name: "Action",
        selector: (row)=> row.action,
         center: "true"
    },
]
export const fetchDepartments = async () => {
    let departments
    try{
      const response = await axios.get('http://localhost:3100/api/department',{
        headers:{
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      })
      if(response.data.success){
      departments = response.data.departments
              }
            } catch(error){ 
if(error.response && !error.response.data.success ){
alert(error.response.data.error)}
                }
                return departments
              };



              export const getEmployees = async (id) => {
                let employees
                try{
                  const response = await axios.get(`http://localhost:3100/api/employee/department/${id}`,{
                    headers:{
                      Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  console.log(response)
                  if(response.data.success){
                  employees = response.data.employees
                          }
                        } catch(error){ 
            if(error.response && !error.response.data.success ){
            alert(error.response.data.error)}
                            }
                            return employees
                          };

              export const EmployeeButtons =({Id,onDepartmentDelete}) =>{
                const navigate= useNavigate();
               
                return (
                    <div className="flex space-x-3">
                    <button className="px-3 py-1 bg-teal-600 text-white"
                    onClick={()=> navigate(`/admin-dashboard/employees/${Id}`)}>View</button>
                    <button className="px-3 py-1 bg-blue-600 text-white"
                    onClick={()=> navigate(`/admin-dashboard/employees/edit/${Id}`)}
                    > Edit</button>
                    <button className="px-3 py-1 bg-yellow-600 text-white"
                    onClick={() => navigate(`/admin-dashboard/employees/leaves/${Id}`)}
                    > Leave</button>
                    </div>
                )
            };
            const getHandicapStyle = (status) => {
                switch(status) {
                  case 'none': return 'text-green-500';
                  case 'physical': return 'text-blue-500';
                  case 'visual': return 'text-purple-500';
                  case 'hearing': return 'text-yellow-500';
                  case 'mental': return 'text-pink-500';
                  default: return 'text-gray-500';
                }
              };