import JWT from "jsonwebtoken"
import User from "../models/user.js";

const secret = "$uperkey#123"

function createTokenForUser(user) {
  const payload = {
    _id: user._id,
    fullName: user.fullName,
    email: user.email,
    profileImageURL: user.profileImageURL,
    role: user.role
  };
  const token = JWT.sign(payload, secret)
  return token;
}

function validateToken(token) {
  const payload = JWT.verify(token, secret);
  return payload;
}

export default { createTokenForUser, validateToken };

