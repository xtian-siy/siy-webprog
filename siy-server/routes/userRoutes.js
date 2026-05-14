const express = require('express');
const { getUsers, createUser, updateUser, deleteUser, loginUser } = require('../controllers/userController');

const router = express.Router();

router.route('/').get(getUsers).post(createUser);
router.route('/:id').put(updateUser).delete(deleteUser);

router.post('/login', loginUser);

// ← ADDED: /register route that SignUpPage calls via registerUser()
router.post('/register', createUser);

module.exports = router;