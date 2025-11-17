let user = require("../models/userModel");

exports.editUser = async (req, res) => {
  try {
    let { userName, password, bio, email, profile } = req.body;

    //variable to store profile pic
    pro = req.file ? req.file.filename : profile;

    let { id } = req.params;
    console.log(id);

    let updatedUser = await user.findByIdAndUpdate(
      { _id: id },
      {
        userName,
        password,
        bio,
        profile: pro,
        email,
      },
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    let users = await user
      .find({ email: { $ne: "admin@gmail.com" } })
      .select('-password');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json(error);
  }
};
