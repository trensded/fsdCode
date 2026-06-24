const User = require('../model/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


const jwt_secret = 'trendsed nodejs'

const getUser = async (req, res) => {
    let userList = await User.find({})
    res.status(200).json(userList)
}

const getUserById = async (req, res) => {
    console.log(req.params.id, 'id');
    let user = await User.findById(req.params.id)
    res.json(user)
}


const createUser = async (req, res) => {
    const { Name, Email } = req.body

    //validation
    if (!Name) {
        return res.status(400).json({ success: false, message: 'Name is required' })
    }
    if (!Email) {
        return res.status(400).json({ success: false, message: 'Email is required' })
    }

    const existingUser = await User.findOne({ email: Email })
    console.log(existingUser)
    if (existingUser) {
        return res.status(409).json({ success: false, message: "This email is registered already" })
    }

    console.log(req.body)
    const newUser = new User({ name: req.body.Name, email: req.body.Email })
    await newUser.save()

    res.json({ success: true, message: 'User saved successfully', data: newUser })
}


const editUser = async (req, res) => {

    let UpdateUser = await User.findByIdAndUpdate(req.params.id, {
        name: req.body.Name,
        email: req.body.Email
    })

    res.json({ message: UpdateUser })
}

const deleteUser = async (req, res) => {
    let deletedUser = await User.findByIdAndDelete(req.params.id)
    res.json({ message: `${deletedUser.name} details deleted successfully` })
}


const login = async (req, res) => {
    const { email, password } = req.body

    const userDetails = await User.findOne({ email })

    const isMatch = await bcrypt.compare(password, userDetails.password)

    if (isMatch) {

        const token = jwt.sign({ name: 'John', id: '3454234' }, jwt_secret)
        res.status(200).json({ token })
    } else {
        res.status(400).send('Wrong password or username')
    }


}

const register = async (req, res) => {
    const { name, password, email } = req.body

    const hashedPasword = await bcrypt.hash(password, 10)

    const newUser = new User({
        name, password: hashedPasword, email
    })

    console.log('test')

    const registeredUser = await newUser.save()

    res.send('Successfuly created')
}

module.exports = { getUser, getUserById, createUser, editUser, deleteUser, login, register }