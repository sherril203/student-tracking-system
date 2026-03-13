import { useState } from "react";
import { Routes, Route } from "react-router";
import Home from "../components/Home";
import Login from "../components/Login";
import SignUp from "../components/SignUp";
import StudentData from "../components/StudentData";
import Attendence from "../components/Attendence";
import AdminPage from "../admin/AdminPage";
import AdminLogin from "../admin/AdminLogin";
import AdminSign from "../admin/AdminSign";
import StaffAssign from "../admin/StaffAssign";
import Dashboard from "../User/Dashboard";



const Routers = () => {
 


  return (
  
     <Routes>
        <Route path="/"element={<Home/>}/>
        <Route path="/login"element={<Login/>}/>
        <Route path="/signup"element={<SignUp/>}/>
        <Route path="/addstudent" element={<StudentData/>}/>
        <Route path="/attendence" element={<Attendence/>}/>
        <Route path="/admin" element={<AdminPage/>}/>
        <Route path="/adminlogin" element={<AdminLogin/>}/>
        <Route path="/adminsign" element={<AdminSign/>}/>
        <Route path="/assign" element={<StaffAssign/>}/>
        <Route path="/dashboard"element={<Dashboard/>}/>
     </Routes>
  );
};

export default Routers;