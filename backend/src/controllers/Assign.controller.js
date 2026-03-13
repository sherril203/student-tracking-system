const AssignModel = require('../model/staff.model')

const postStaffAssign = async (req, res) => {
    try {
        const staffdata = req.body
        const data = new AssignModel (staffdata)
        await data.save()
        return res.status(201).send({message:"staff data added"})
    }
    catch(err){
        return res.status(500).send({message:"data not found"})
    }
}
const displayStaffAssign=async(req,res)=>{
    try{
        const displaydata=await AssignModel.find().sort({_id:-1})
        return res.status(200).send({message:displaydata})
    }
    catch(err){
return res.status(500).send({message:"data not found"})
    }
}
const  updateStaffAssign=async(req,res)=>{
    try{
        const id=req.params.id
        const updatedata=await AssignModel.findByIdAndUpdate(id, req.body)
        return res.status(200).send({message:"data updated"})
    }
catch(err){
return res.status(500).send({message:"data not found"})
    }
}
const  deleteStaffAssign=async(req,res)=>{
    try{
        const id=req.params.id
        const deletedata=await AssignModel.findByIdAndDelete(id)
        return res.status(200).send({message:"data deleted"})
    }
catch(err){
return res.status(500).send({message:"data not found"})
    }
}
module.exports={postStaffAssign,displayStaffAssign,updateStaffAssign,deleteStaffAssign}