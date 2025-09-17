const jwt = require('jsonwebtoken');
    const JWT_SECRET = process.env.JWT_SECRET;

function generateToken(user) {
        return jwt.sign(
    {
          id: user._id,
      githubId: user.githubId,
          username: user.username,
      email: user.email,
    },
    JWT_SECRET,
    { expiresIn: '1d' }
  )
}
module.exports = { generateToken }