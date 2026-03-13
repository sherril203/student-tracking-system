const adminModel = require('../model/admin.model')
const bcrypt = require('bcrypt')
const tokengenerator = require('../middleware/token')
const AdminRegister = async (req,res) => {
    try {
        const userdata = req.body
        const existdata = await adminModel.findOne({ email: userdata.email })
        if (existdata) {
            return res.status(400).send({ message: "already registered" })
        }
        const hashedpassword = await bcrypt.hash(userdata.password, 10)
        const newUser = new adminModel({
            ...userdata,
            password: hashedpassword
        })
        await newUser.save()
         return res.status(200).send({ message: "register successfully"})
    }
    catch (err) {
        return res.status(500).send({ message: err })
    }

}
const LoginAdmin = async(req, res)=> {
    try {
        const { email, password } = req.body
        const existdata = await adminModel.findOne({ email })
        if (!existdata) {
            return res.status(400).send({ message: "already registered" })
        }
        const matchedpassword = await bcrypt.compare(password, existdata.password)
        if (!matchedpassword) {
            return res.status(400).send({ message: "invalid" })
        }
        const token = tokengenerator(existdata._id)
         return res.status(200).send({ token,id:existdata._id,
            message: "login successfully"})
    }
    catch (err) {
 return res.status(500).send({ message: err })
    }

}
module.exports = { AdminRegister, LoginAdmin }