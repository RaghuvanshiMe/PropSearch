import jwt from 'jsonwebtoken';

const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });

  // Set JWT as HTTP-Only Cookie? Or just return it.
  // We'll just return it in the response for React to store (or we can use cookies).
  // Returning it is simpler for a REST API. Let's just return it in the response body.
  return token;
};

export default generateToken;
