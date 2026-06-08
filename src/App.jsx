import { useState,useEffect } from 'react'
import Hookreducer from './Hookreducer'
import './App.css'
import { DataContext } from './Courses'
import { RouterProvider } from 'react-router-dom'
import router from './Router'
import { Provider } from 'react-redux'
import LoginInfo from './Login'
import Hook from './Hook'
import {store} from '../Store/Store'
function App() {

const [enrolled, setenrolled] = useState(() => {
  const saved = localStorage.getItem("enrolled");
  return saved ? JSON.parse(saved) : [];
});
useEffect(() => {
  localStorage.setItem("enrolled", JSON.stringify(enrolled));
}, [enrolled]);
   const[login,setlogin]=useState(false);
   const [mycourses, setmycourses] = useState([]);
   const[signup,setsignup]=useState(false);
   const[Loggedname,setLoggedname]=useState("");
   const[emailid,setemailid]=useState("");
const[notification,setnotification]=useState([]);
const [showNotifications, setShowNotifications] = useState(false);
   const isloggedin= login || signup;
   const[payvalue,setpayvalue]=useState(0);
  return (
    <>
    <Provider store={store}>
   <DataContext.Provider value={{ enrolled, setenrolled,login,setlogin,signup,setsignup,isloggedin,Loggedname,setLoggedname,setemailid,emailid,setnotification,notification,payvalue,setpayvalue,showNotifications,mycourses, setmycourses, setShowNotifications}}>
        <RouterProvider router={router} />
      </DataContext.Provider> 
      </Provider>
     

    

    </>
  )
}

export default App
