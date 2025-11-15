import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserEdit() {

    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const {id}= useParams();
    const navigate=useNavigate();

    
    useEffect(()=>{
        // Fetch user data by id and populate the form fields
        getUserData();
    },[]);

    const getUserData= async ()=>{
        console.log("Editing user with id:", id);
        const url=`http://localhost:3000/users/${id}`;
        let response = await fetch (url); 
        response=await response.json();


        setName(response.name);
        setEmail(response.email);
        setAge(response.age);
        console.log(response);
        
    }


    const updateUser= async ()=>{
        console.log (name,email,age);
        const url=`http://localhost:3000/users/${id}`;      
        let response = await fetch (url,{
            method:"PUT",
             headers: { "Content-Type": "application/json" },
            body:JSON.stringify({name,email,age}),
    });
    response=await response.json();
    console.log(response);  
    if(response){
    alert("User Updated Successfully");
    navigate('/');}
    
    }


    return (
    <div  style={{textAlign:"center"}}>
      <h1>User Edit Page</h1>
      <input  value={name}  onChange={(event)=>setName(event.target.value)} type="text" placeholder="Enter Name" />
      <br />
      <br />
      <br />
      <input  value={email}  onChange={(event)=>setEmail(event.target.value)} type="email" placeholder="Enter Email" />
      <br />        
      <br />
      <br />    
      <input value={age} onChange={(event)=>setAge(event.target.value)} type="number" placeholder="Enter Age" /> 
      <br />
      <br />
      <br />
      <button   onClick={updateUser}>Update User</button>
    </div>
  );
}

export default UserEdit;