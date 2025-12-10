const User = require('../../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const postLogin = async (req, res) => {
    try {
        const { mail, password } = req.body;
        //check if user exists
        const user = await User.findOne({ mail: mail.toLowerCase() });
        if (user && (await bcrypt.compare(password, user.password))) {

            //create JWT token here
            const token = jwt.sign(
                {
                    userId: user._id,
                    mail: user.mail,
                },

                process.env.TOKEN_KEY, {
                expiresIn: '200h',
            }

            );

            return res.status(200).json({
                userDetails: {
                    mail: user.mail,
                    username: user.username,
                    token: token,
                }
            })

        }

        return res.status(400).send('invalid credentials. please try again');

    } catch (error) {
        return res.status(500).send('something went wrong. please try again');
    }
}

module.exports = postLogin;


// {
//     "username": "sagor",
//     "password": "passwordee",
//     "mail": "abc@gmail.com"
// }