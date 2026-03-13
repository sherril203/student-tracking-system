const mongoose=require('mongoose')
const AssignSchema=mongoose.Schema({
    id:{type:Number},
    student_name:{type:String},
    subject:{type:String},
    assigned_staff:{type:String},
    date:{type:Date}
})
const AssignModel=mongoose.model('Assigndata',AssignSchema)
module.exports=AssignModel