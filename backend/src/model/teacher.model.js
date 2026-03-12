const mongoose=require('mongoose')
const TeacherSchema=mongoose.Schema({
    username:{type:String},
    password:{type:String},
    email:{type:String}
})
const TeacherModel=mongoose.model('Teacherdata',TeacherSchema)
module.exports=TeacherModel