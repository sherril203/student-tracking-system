const mongoose=require('mongoose')
const attendenceSchema=mongoose.Schema({
    student_id:{type:Number},
    student_name:{type:String},
    date:{type:Date},
    status:{type:String},
    marked_by:{type:String}
})
const attendenceModel=mongoose.model('attendencedata',attendenceSchema)
module.exports=attendenceModel