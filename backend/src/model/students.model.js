const mongoose=require('mongoose')
const studentSchema=mongoose.Schema({
    student_id:{type:String},
    student_name:{type:String},
    assigned_to:{type:String}
})
const studentModel=mongoose.model('admindata',studentSchema)
module.exports=studentModel