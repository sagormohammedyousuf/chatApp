const User = require('../../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const postRegister = async (req, res) => {
    try {
        const { mail, username, password } = req.body;

        // Check if user already exists

        const userExists = await User.exists({ mail: mail });

        if (userExists) {
            return res.status(409).json({ message: 'User already exists' });
        }

        // password hashing can be added here

        const encreptedPassword = await bcrypt.hash(password, 10);

        //crate user document and svae to database

        const user = await User.create({
            username,
            mail: mail.toLowerCase(),
            password: encreptedPassword,
        })

        //carate JWT token here


        const token = jwt.sign(
            {
                userId: user._id,
                mail: user.mail,
            },

            process.env.TOKEN_KEY, {
            expiresIn: '200h',
        }

        );

        res.status(201).json({
            userDetails: {
                username: user.username,
                mail: user.mail,
                token: token,
            }
        })


    } catch (error) {
        return res.status(500).send(`something went wrong. please try again  ${error.message}`);
    }
}

module.exports = postRegister;