import { useState } from "react";
import { Routes, Route } from "react-router";
import Home from "../components/Home";
import Login from "../components/Login";
import SignUp from "../components/SignUp";
import StudentData from "../components/StudentData";
import Attendence from "../components/Attendence";




const Routers = () => {
 


  return (
  
     <Routes>
        <Route path="/"element={<Home/>}/>
        <Route path="/login"element={<Login/>}/>
        <Route path="/signup"element={<SignUp/>}/>
        <Route path="/addstudent" element={<StudentData/>}/>
        <Route path="/attendence" element={<Attendence/>}/>
     </Routes>
  );
};

export default Routers;