const generateToken = require("../middleware/generateToken");
const { successResponse, errorResponse } = require("../utils/responseHandler");
const User = require("./user.model");

const userRegistration = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    const user = new User({ username, email, password });
    await user.save();
    res.status(200).send({ message: "Registration successful" });
  } catch (error) {
    console.error("Error :", error);
    res.status(500).send({ message: "Registration failed" });
  }
};

const userLoggedIn = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      res.status(404).send({ message: "user not found " });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      res.status(401).send({ message: "password dose not match" });
    }

    const token = await generateToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    });

    res.status(200).send({
      message: "loggin successful",
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
        bio: user.bio,
        profession: user.profession,
      },
    });
  } catch (error) {
    console.error("Error :", error);
    res.status(500).send({ message: "Registration failed" });
  }
};

const userLogOut = async (req, res) => {
  try {
    // Clear cookie that stores token
    res.clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    });

    successResponse(
      res,
      200,
      "Successfully logged out"
    );
  } catch (error) {
    console.error("Error:", error);
    errorResponse({
      res,
      statusCode: 500,
      message: "Failed to log out",
      error,
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users =  await User.find({}, 'email role').sort({createdAt: -1});
    successResponse(res, 200, "All users fetched successfully!", data= users)
  } catch (error) {
    errorResponse(res, 500, "Failed to fetch all users!", error);
  }
}


const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return errorResponse({
        res,
        statusCode: 404,
        message: "user not found",
      });
    }

    return successResponse({
      res,
      statusCode: 200,
      message: "Successfully delete  users",
      data: user,
    });
  } catch (error) {
    console.error("Error:", error);
    return errorResponse({
      res,
      statusCode: 500,
      message: "Failed to delete users",
      error,
    });
  }
};

const updateUserRoll = async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true }
    );
    if (!updatedUser) {
      return errorResponse({
        res,
        statusCode: 404,
        message: "user not found",
        error,
      });
    }

    return successResponse({
      res,
      statusCode: 200,
      message: "user role updated Successfully ",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Error:", error);
    return errorResponse({
      res,
      statusCode: 500,
      message: "Failed to updated user",
      error,
    });
  }
};

const editUserProfile = async (req, res) => {
  const { id } = req.params;
  const { username, profileImage, bio, profession } = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { username, profileImage, bio, profession },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return errorResponse(res, 404, "User not found");
    }

    return successResponse(res, 200, "User profile updated successfully", updatedUser);

  } catch (error) {
    console.error("Error updating profile:", error);

    if (error.code === 11000) {
      return errorResponse(res, 400, "Username already exists");
    }

    return errorResponse(res, 500, "Failed to update user profile", error);
  }
};




module.exports = {
  userRegistration,
  userLoggedIn,
  userLogOut,
  getAllUsers,
  deleteUser,
  updateUserRoll,
  editUserProfile,
};
