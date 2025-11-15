import UserList from "./UserList"
import UserAdd from "./UserAdd"
import { NavLink, Route, Routes } from "react-router-dom"
import UserEdit from "./UserEdit"
function App() {
  
  return (
    <>
   <div >
    {/* <UserList /> */}

    <ul className="nav-list">
      <li><NavLink to="/">User List</NavLink></li>
      <li><NavLink to="/add-user">Add User</NavLink></li>
    </ul>

<Routes>
  <Route path="/" element={<UserList />} />
  <Route path="/add-user" element={<UserAdd />} />
  <Route path="/edit-user/:id" element={<UserEdit />} />
</Routes>

   </div>
    </>
  )
}

export default App
