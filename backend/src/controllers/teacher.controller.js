const TeacherModel = require('../model/teacher.model')
const bcrypt = require('bcrypt')
const tokengenerator = require('../middleware/token')
const UserRegister = async (req, res) => {
    try {
        const userdata = req.body
        const existdata = await TeacherModel.findOne({ email: userdata.email })
        if (existdata) {
            return res.status(400).send({ message: "already registered" })
        }
        const hashedpassword = await bcrypt.hash(userdata.password, 10)
        const newUser = new TeacherModel({
            ...userdata,
            password: hashedpassword
        })
        await newUser.save()
         return res.status(200).send({ message: "register successfully"})
    }
    catch (err) {
        return res.status(500).send({ message: "invalid data" })
    }

}
const LoginUser = async(req, res)=> {
    try {
        const { email, password } = req.body
        const existdata = await TeacherModel.findOne({ email })
        if (!existdata) {
            return res.status(400).send({ message: "not registered" })
        }
        const matchedpassword = await bcrypt.compare(password, existdata.password)
        if (!matchedpassword) {
            return res.status(400).send({ message: "invalid" })
        }
         const token = tokengenerator(existdata._id)

        return res.status(200).send({
            token,
            id: existdata._id,
            message: "login successfully"
        })
    }
    catch (err) {
 return res.status(500).send({ message: "invalid data" })
    }

}
module.exports = { UserRegister, LoginUser }