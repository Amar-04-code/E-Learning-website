import { createBrowserRouter,RouterProvider } from "react-router-dom";
import Home from './Home'
import Enroll from './Enroll'
import Courses from "./Courses";
import Login from './Login'
import About from './About'
import NotFound  from "./NotFound";
import Signup from './Signup'
import Courseplayer from './Courseplayer'
import Blog from './Blog'
import Profile from './Profile'
import Offercoupons from "./Offercoupons";
import Payment from "./Payment";
import Referandearn from "./Referandearn";
import Forgetpassword from "./Forgetpassword";
import Mycoursespage from "./Mycoursespage";
import Paymentsubscriptions from "./Paymentsubscriptions";
const router=createBrowserRouter([
    {
      path:'/',
      element:<Home/>, 
      errorElement:<NotFound/>
    },
    {
    path:'/Login',
    element:<Login/>,
    errorElement:<NotFound/>
  },
  {
    path:'/Courses',
    element:<Courses/>,
    errorElement:<NotFound/>
  },
  {
    path:'/Enroll',
    element:<Enroll/>,
    errorElement:<NotFound/>
  },
  {
    path:'/About',
    element:<About/>,
    errorElement:<NotFound/>
  },
  {
    path:'/Signup',
    element:<Signup/>,
    errorElement:<NotFound/>
  },
  {
    path:'/Blog',
    element:<Blog/>,
    errorElement:<NotFound/>
  },
  {
    path:'/Profile',
    element:<Profile/>,
    errorElement:<NotFound/>
  },
  {
    path:'/course/:id',
    element:<Courseplayer/>,
    errorElement:<NotFound/>
  },
  {
    path:'/Offercoupons',
    element:<Offercoupons/>,
    errorElement:<NotFound/>
  },
  {
    path:'/Payment',
    element:<Payment/>,
    errorElement:<NotFound/>
  },
  {
    path:'/referandearn',
    element:<Referandearn/>,
    errorElement:<NotFound/>
  },
  {
    path:'/Mycoursespage',
    element:<Mycoursespage/>,
    errorElement:<NotFound/>
  },
  {
    path:'/Paymentsubscriptions',
    element:<Paymentsubscriptions/>,
    errorElement:<NotFound/>
  },
  {
    path:'/Forgetpassword',
    element:<Forgetpassword/>,
    errorElement:<NotFound/>
  }
  

])

export default router;
