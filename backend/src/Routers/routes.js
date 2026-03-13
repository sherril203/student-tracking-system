const express = require('express');
const router = express.Router();
const AdminControllers=require('../controllers/admin.controllers')
const UserControllers=require('../controllers/teacher.controller')
const attendence=require('../controllers/student.controllers')
const staffAssign=require('../controllers/Assign.controller')

router.post('/login',UserControllers.LoginUser)
router.post('/signup',UserControllers.UserRegister)
router.post('/adminlogin',AdminControllers.LoginAdmin)
router.post('/adminSignup',AdminControllers.AdminRegister)
router.post('/postdata',attendence.postStudentdata)
router.get('/getdata',attendence.displayStudentdata)
router.put('/update/:id',attendence.updateStudentdata)
router.delete('/delete/:id',attendence.deleteStudentdata)
router.post('/postassign',staffAssign.postStaffAssign)
router.get('/getAssign',staffAssign.displayStaffAssign)
router.put('/updateAssign/:id',staffAssign.updateStaffAssign)
router.delete('/deleteAssign/:id',staffAssign.deleteStaffAssign)
module.exports=router 