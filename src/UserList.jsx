import { useEffect, useState } from 'react'
import './App.css'
import { useNavigate } from 'react-router-dom';

function UserList() {
  
  const [userData, setUserData] = useState([])
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    getUserData();
  },[]);


  const getUserData = async () => {
      const url="http://localhost:3000/users";
      let response = await fetch(url);
      response=await response.json();
      console.log(response);
      setUserData(response);
      setLoading(false);
  }


  const deleteUser = async (id) => {
      console.log(id);
      const url=`http://localhost:3000/users/${id}`;
      let response = await fetch(url, { method: "DELETE" });
      response=await response.json();
      if(response){
        alert("User Deleted Successfully");
      }
      console.log(response);
      getUserData();
  }



  const editUser = (id) => {
      console.log("Edit user with id:", id);
      // Implement edit functionality here
      navigate('/edit-user/' + id);
  }


  return (
    <>
   <div >
     <h1>Integrate JSON Server API and Loader</h1>
     <ul className='user-list-head'>
      <li>Name</li>
      <li>Email</li>
      <li>Age</li>
      <li>Actions</li>
     </ul>
    {
      !loading ?
      userData && userData.map((user)=>(
        <ul key={user.id} className='user-list'>
          <li>{user.name} </li>
          <li>{user.email} </li>
          <li>{user.age} </li>
          <li>
            <button onClick={()=>deleteUser(user.id)}>Delete</button>
            <button onClick={()=>editUser(user.id)}>Edit</button>
          </li>

        </ul>
      )):<h1>Data Loading...</h1>
    }
   </div>
    </>
  )
}

export default UserList