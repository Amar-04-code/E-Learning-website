import { createSlice } from "@reduxjs/toolkit";
const enrolledCourse=createSlice({
    name:"Enrolled Course",
    initialState:[],
    reducers:
    {
        AddItem(state,action)
        {
      state.push(action.payload)
        },
        RemoveItem(state,action)
        {
let newProduct=state.filter((item)=>item.id!=action.payload)
return newProduct;
        }
    }
})
export default enrolledCourse.reducer
export  let {AddItem,RemoveItem}=enrolledCourse.actions