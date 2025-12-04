const express = require("express");
const router = express.Router();
const { Signup, Login, getUser } = require("../../Controller/User/user");
const validateSchema = require('../../Controller/User/userValid');


/**
 * @swagger
 * /signup:
 *   post:
 *     summary: Signup a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: User created successfully
 */
router.post('/signup', Signup);

router.post("/signup",validateSchema, Signup);


router.post("/login", Login);
router.get("/get", getUser)


module.exports = router;
