import { createSlice } from "@reduxjs/toolkit";
import reducer from "./EnrolledCourseSlice";
const signupdb=createSlice({
    reducers:
    {
       name:"",
       initialState:[],
       reducer:
       {
        AddUser(state,action)
        {

        },
        DeleteUser(state,action)
        {

        }
       }
    }
})
export default signupdb.reducer
export let {AddUser,DeleteUser}=signupdb.actions