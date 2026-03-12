const mongoose=require('mongoose')
const adminSchema=mongoose.Schema({
    username:{type:String},
    password:{type:String},
    email:{type:String}
})
const adminModel=mongoose.model('admindata',adminSchema)
module.exports=adminModel