import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function UserAdd() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const navigate=useNavigate();

    const createUser= async ()=>{
        console.log (name,email,age);
        const url="http://localhost:3000/users";
        let response = await fetch (url,{
            method:"POST",
             headers: {
            "Content-Type": "application/json"
        },
            body:JSON.stringify({name,email,age}),
    });
    response=await response.json();
    console.log(response);
    if(response){
    alert("User Added Successfully");
    navigate('/');
    }
    }

  return (
    <div style={{textAlign:"center"}}>
      <h1>Add New user</h1>
      <input onChange={(event)=>setName(event.target.value)} type="text" placeholder="Enter Name" />
      <br />
      <br />
      <br />
      <input onChange={(event)=>setEmail(event.target.value)} type="email" placeholder="Enter Email" />
      <br />        
      <br />
      <br />    
      <input onChange={(event)=>setAge(event.target.value)} type="number" placeholder="Enter Age" /> 
      <br />
      <br />
      <br />
      <button onClick={createUser} >Add User</button>
    </div>
  )
}

export default UserAdd