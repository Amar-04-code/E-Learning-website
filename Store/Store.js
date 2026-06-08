import { configureStore } from "@reduxjs/toolkit";
import enrolledSlice from './EnrolledCourseSlice'
export const store=configureStore({
    reducer:
    {
        enrolled:enrolledSlice
    }
})