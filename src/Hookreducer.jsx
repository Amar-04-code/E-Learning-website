import { useReducer } from "react";

function Hookreducer()
{
    function reducer(state,action)
    {
        switch(action.type)
        {
case "INCREMENT":
 return state+1;
 case "DECREMENT":
 return state-1;
 case "RESET":
 return 0;
  Default:
 return state;
        }
    }
    const initialvalue=0;
    const[state,dispatch]=useReducer(reducer,initialvalue)
return(
    <>
    <h2 className="m-5">{state}</h2>
    <div className="flex justify-center m-30">
   <button onClick={()=>dispatch({type:"INCREMENT"})} className="m-10 bg-blue-200 rounded p-4">Increment</button>
   <button onClick={()=>dispatch({type:"DECREMENT"})} className="m-10 bg-blue-200 rounded p-4">Decrement</button>
   <button onClick={()=>dispatch({type:"RESET"})} className="m-10 bg-blue-200 rounded p-4">Reset</button>
   </div>
    </>
)

}
export default Hookreducer
// import axios from "axios";
// import { useEffect, useState } from "react";

// function Hookreducer() {

// const APIVALUE = "http://localhost:3000/Values";

// const [users, setUsers] = useState([]);
// const [username, setusername] = useState("");
// const [email, setemail] = useState("");
// const [userpassword, setuserpassword] = useState("");


// function fetchUsers(){
// axios.get(APIVALUE)
// .then((res)=> setUsers(res.data))
// .catch((err)=> console.log(err));
// }

// useEffect(()=>{
// fetchUsers();
// },[]);


// function handleSubmit(e){
// e.preventDefault();

// axios.post(APIVALUE,{
// name:username,
// email:email,
// password:userpassword
// })
// .then(()=>{
// fetchUsers();
// })
// .catch((err)=>console.log(err));

// setusername("");
// setemail("");
// setuserpassword("");
// }

// function handleDelete(id){
// axios.delete(`${APIVALUE}/${id}`)
// .then(()=> fetchUsers());
// }


// function handleUpdate(id){
// axios.put(`${APIVALUE}/${id}`,{
// name:username,
// email:email,
// password:userpassword
// })
// .then(()=> fetchUsers());
// }


// function handlePatch(id){
// axios.patch(`${APIVALUE}/${id}`,{
// name:username
// })
// .then(()=> fetchUsers());
// }

// return(
// <div className="p-10">

// <form onSubmit={handleSubmit} className="mb-6">
// <input
// value={username}
// onChange={(e)=>setusername(e.target.value)}
// placeholder="Name"
// className="border p-2 mr-2"
// />

// <input
// value={email}
// onChange={(e)=>setemail(e.target.value)}
// placeholder="Email"
// className="border p-2 mr-2"
// />

// <input
// value={userpassword}
// onChange={(e)=>setuserpassword(e.target.value)}
// placeholder="Password"
// className="border p-2 mr-2"
// />

// <button className="bg-blue-500 text-white p-2">
// Add User
// </button>
// </form>

// {users.map((user)=>(
// <div key={user.id} className="border p-3 mb-2">

// <p>{user.name}</p>
// <p>{user.email}</p>

// <button
// onClick={()=>handleDelete(user.id)}
// className="bg-red-500 text-white px-2 mr-2">
// Delete
// </button>

// <button
// onClick={()=>handleUpdate(user.id)}
// className="bg-green-500 text-white px-2 mr-2">
// PUT
// </button>

// <button
// onClick={()=>handlePatch(user.id)}
// className="bg-yellow-500 text-white px-2">
// PATCH
// </button>

// </div>
// ))}

// </div>
// );
// }

// export default Hookreducer;




//JSON → id (data identifier)
//React JSX → key (render identifier)