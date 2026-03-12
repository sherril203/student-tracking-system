const attendenceModel  = require('../model/attendence.model')

const postStudentdata = async (req, res) => {
    try {
        const studentdata = req.body
        const data = new attendenceModel (studentdata)
        await data.save()
        return res.status(201).send({message:"student data added"})
    }
    catch(err){
        return res.status(500).send({message:"data not found"})
    }
}
const displayStudentdata=async(req,res)=>{
    try{
        const displaydata=await attendenceModel.find().sort({_id:-1})
        return res.status(200).send({message:displaydata})
    }
    catch(err){
return res.status(500).send({message:"data not found"})
    }
}
const  updateStudentdata=async(req,res)=>{
    try{
        const id=req.params.id
        const updatedata=await attendenceModel.findByIdAndUpdate(id, req.body, {new:true})
        return req.status(200).send({message:"data updated"})
    }
catch(err){
return res.status(500).send({message:"data not found"})
    }
}
const  deleteStudentdata=async(req,res)=>{
    try{
        const id=req.params.id
        const deletedata=await attendenceModel.findByIdAndDelete(id)
        return req.status(200).send({message:"data deleted"})
    }
catch(err){
return res.status(500).send({message:"data not found"})
    }
}
module.exports={postStudentdata,displayStudentdata,updateStudentdata,deleteStudentdata}