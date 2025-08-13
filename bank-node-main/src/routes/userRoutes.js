const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/', userController.createUser.bind(userController));    // POST /api/users
router.get('/', userController.getAllUsers.bind(userController));     // GET /api/users
router.get('/:id', userController.getUserById.bind(userController));  // GET /api/users/:id
router.put('/:id', userController.updateUser.bind(userController));   // PUT /api/users/:id
router.delete('/:id', userController.deleteUser.bind(userController)); // DELETE /api/users/:id

module.exports = router;
