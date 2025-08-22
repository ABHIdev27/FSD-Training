import { Route, Routes } from 'react-router-dom'
import Login from './pages/login'
import Dashboard from './pages/dashboard'
import Home from './pages/home'
import About from './pages/about'
import ViewUser from './pages/viewUser'
import AddUser from './pages/addUser'
import RouteDemo from './pages/routedemo'
import HookDemo1 from './pages/hookDemo1'
import HookDemo2 from './pages/hookDemo2'
import HookDemo3 from './pages/hookDemo3'
import HookDemo4 from './pages/hookDemo4'
import ProtectedRoutes from './context/protectedRoutes'
import EditUser from './pages/editUser'
import UserHome from './pages/user/UserHome'
import UserDashboard from './pages/user/userDashboard'
import UserTask from './pages/user/userTask'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* Admin Dashboard with nested routes */}
        <Route path="/dash" element={
          <ProtectedRoutes userRole="admin">
            <Dashboard />
          </ProtectedRoutes>
        }>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="add" element={<AddUser />} />
          <Route path="view" element={<ViewUser />} />
          <Route path="edit/:uid" element={<EditUser />} />
        </Route>

        {/* User Dashboard with nested routes */}
        <Route path="/userDash" element={
          <ProtectedRoutes userRole="user">
            <UserDashboard />
          </ProtectedRoutes>
        }>
          
        </Route>
        <Route path='/userDash/home' element={<UserHome />} />
          <Route path="/userDash/task" element={<UserTask />} />

        {/* Demo routes */}
        <Route path="/demo" element={<RouteDemo />} />
        <Route path="/hook1" element={<HookDemo1 />} />
        <Route path="/hook2" element={<HookDemo2 />} />
        <Route path="/hook3" element={<HookDemo3 />} />
        <Route path="/hook4" element={<HookDemo4 />} />

        {/* 404 route for undefined paths */}
        <Route path="*" element={<div>Page Not Found</div>} />
      </Routes>
    </>
  )
}

export default App