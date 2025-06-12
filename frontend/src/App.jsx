import {BrowserRouter,Navigate,Routes,Route} from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import PrivateRoutes from './utils/PrivateRoutes';
import RoleBaseRoutes from './utils/RoleBaseRoutes';
import DepartmentList from './components/department/DepartmentList';
import AddDepartment from './components/department/AddDepartment';
import EditDepartment from './components/department/EditDepartment';
import List from './components/employee/List';
import Add from './components/employee/Add';
import AddSalary from './components/salary/Add';
import View from './components/employee/View';
import ViewT from './components/teacher/View';
import Edit from './components/employee/Edit';
import EditT from './components/teacher/Edit';
import AddT from './components/teacher/Add'
import ListT from './components/teacher/List'
import LeaveList from './components/leave/List';
import SummaryCard from './components/EmployeeDashboard/Summary';
import AddLeave from './components/leave/Add';
import Setting from './components/EmployeeDashboard/Setting';
import Table from "./components/leave/table";
import Detail from './components/leave/Detail';
import Attendance from './components/attendance/Attendance';
import AttendanceReport from './components/attendance/AttendanceReport';
import Dashboard from './components/dashboard/Dashboard'; 
import TeacherDashboard from './pages/TeacherDashboard';
import CourseList from './components/teacher/CourseList.jsx';
import CourseForm from './components/teacher/CourseForm.jsx';
function App() {
  return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Navigate to="/admin-dashboard" />}></Route>
<Route path="/login" element={<Login />}></Route>
<Route path="/admin-dashboard" element={
  <PrivateRoutes>
    <RoleBaseRoutes requiredRole={["admin"]}>
  <AdminDashboard />
  </RoleBaseRoutes>
  </PrivateRoutes>
  }>

    <Route index element={<Dashboard />}></Route>
    
    <Route path="/admin-dashboard/departments" element={<DepartmentList />}></Route>
    <Route path="/admin-dashboard/add-department" element={<AddDepartment />}></Route>
    <Route path="/admin-dashboard/department/:id" element={<EditDepartment/>}></Route>
    
    <Route path="/admin-dashboard/employees" element={<List/>}></Route>
    <Route path="/admin-dashboard/add-employee" element={<Add />}></Route>
    <Route path="/admin-dashboard/employees/:id" element={<View />}></Route>
    <Route path="/admin-dashboard/employees/edit/:id" element={<Edit />}></Route>
    <Route path="/admin-dashboard/salary/add/" element={<AddSalary />}></Route>
    <Route path="/admin-dashboard/leaves" element={<Table/>}></Route>
    <Route path="/admin-dashboard/leaves/:id" element={<Detail/>}></Route>
    <Route path="/admin-dashboard/employees/leaves/:id" element={<LeaveList/>}></Route>
    <Route path='/admin-dashboard/settings' element={<Setting/>}></Route>
    <Route path='/admin-dashboard/attendance' element={<Attendance/>}></Route>
    <Route path='/admin-dashboard/attendance-report' element={<AttendanceReport/>}></Route>
    <Route path="/admin-dashboard/teachers" element={<ListT />} />
    <Route path="/admin-dashboard/teachers/:id" element={<ViewT />} />
    <Route path="/admin-dashboard/teachers/edit/:id" element={<EditT />} />
    <Route path="/admin-dashboard/teachers/add" element={<AddT />} />








  </Route>
<Route path="/employee-dashboard" element={
  <PrivateRoutes>
    <RoleBaseRoutes requiredRole={["admin","employee"]}>
    <EmployeeDashboard />
    </RoleBaseRoutes>
  </PrivateRoutes>
  }>
    <Route index element={<SummaryCard />}></Route>
    <Route  path="profile/:id" element={<View />}></Route>
    <Route  path="leaves/:id" element={<LeaveList />}></Route>
    <Route  path="add-leave" element={<AddLeave />}></Route>
    <Route  path="settings" element={<Setting />}></Route>



  </Route>
  







  
    {/* //////////////  <Route path="/teacher-dashboard" element={<TeacherDashboard />}></Route>*/}




{/* ////////////// */}
<Route path="/teacher-dashboard" element={
  <PrivateRoutes>
    <RoleBaseRoutes requiredRole={["admin","teacher"]}>
    <TeacherDashboard />
    </RoleBaseRoutes>
  </PrivateRoutes>
  }>
    <Route index element={<SummaryCard />}></Route>
    <Route  path="/teacher-dashboard/profile/:id" element={<ViewT />}></Route>
    <Route  path="/teacher-dashboard/leaves/:id" element={<LeaveList />}></Route>
    <Route  path="/teacher-dashboard/add-leave" element={<AddLeave />}></Route>
    <Route path="courses" element={<CourseList />} />
    <Route path="courses/add" element={<CourseForm />} />
    <Route path="courses/edit/:id" element={<CourseForm />} />
    <Route  path="/teacher-dashboard/settings" element={<Setting />}></Route>



  </Route>





</Routes>
</BrowserRouter>
  );
}

export default App;