import { Link, Outlet } from "react-router-dom";

import Navbar from "../../components/userNav"; // Corrected relative path

function UserDashboard() {
  return (
    <>
      <Navbar />
      <h1>User Dashboard Page</h1>
      <Outlet />
      {/* <a href="/dash/home">Home</a> */}
      <Link to='/userDash/home'>Home</Link>
    </>
  )
}
export default UserDashboard;