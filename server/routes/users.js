const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');
const { getAllUsers } = require('../controllers/userController'); // controller function

// Use controller OR inline route. Here using controller:
router.get('/', authMiddleware, getAllUsers);  // GET /users

// OR inline (remove the above line if using this)
// router.get('/', authMiddleware, async (req, res) => {
//   try {
//     const users = await User.find().select('-password'); // exclude password
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

module.exports = router;
