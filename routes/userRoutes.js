
const express = require('express')
const router = express.Router()

const { getUser, getUserById, createUser, editUser, deleteUser, login, register } = require('../controller/userController')
const authMiddleware = require('../middleware/authMiddleware')

router.get('/', authMiddleware, getUser)

router.get('/:id', getUserById)

router.post('/', createUser)

router.put('/:id', editUser)

router.delete('/:id', deleteUser)

router.post('/login', login)
router.post('/register', register)

module.exports = router;