const mongoose = require("mongoose");
const bcrypt = require('bcrypt');

const usersSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: { type: String, required: true, unique: true },

  password: {
    type: String,
    required: true,
  },
  profileImage: String,
  bio: {
    type: String,
    maxLength: 200,
  },
  profession: String,
  role: {
    type: String,
    default: "user",
  },
  createdAt:{type:Date, default:Date.now}
});


usersSchema.pre("save", async function(next) {
  const user = this;
  if (!user.isModified('password')) return next() ;
  const hashedPassword = await bcrypt.hash(user.password, 10);
  user.password =hashedPassword;


  next()
})


usersSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword,this.password)
}
const User = mongoose.model('User', usersSchema);

module.exports = User
