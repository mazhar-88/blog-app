const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const usersmodel = require("../model/usermodel");

JWT_SECRET = process.env.JWT_SECRET;


async function Register(req, res) {
    try {
        const { name, email, password } = req.body;
        const existingUser = await usersmodel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'Email already exists', statuscode: 409 });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await usersmodel.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: 'User Added Successfully',
            statuscode: 201
        });
    } catch (error) {
        res.send(error)
    }
}

async function Login(req, res) {
    try {
        const { email, password } = req.body;
        const user = await usersmodel.findOne({ email });
        console.log('user', user)

        if (!user) {
            return res.status(401).json({ message: 'Invalid Credentials', statuscode: 401 });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid Credentials', statuscode: 401 });
        }

        const token = jwt.sign(
            {
                userId: user._id,
                email: user.email,
                role: user.role || 'user',

            },
            JWT_SECRET,
            { expiresIn: '1d' }
        );


        res.status(200).json({
            message: 'User logged in successfully',
            statuscode: 200,
            user: {
                userId: user._id,
                name: user.name,
                email: user.email,
                token: token
            }
        });
    } catch (error) {
        res.send(error)
    }
}

module.exports = {
    Register,
    Login
}