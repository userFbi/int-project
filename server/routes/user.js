const express = require('express');

const router = express.Router();

const UC = require('../controller/user');

router.get('/viewUser', UC.viewUser);
router.post('/createUser', UC.createUser);
router.post("/loginUser", UC.loginUser);
router.delete('/deleteUser/:id', UC.deleteUser);
router.patch('/updateUser/:id', UC.updateUser);

module.exports = router;