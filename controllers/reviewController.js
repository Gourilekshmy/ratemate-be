const review = require("../models/reviewModel");

exports.addReview = async (req, res) => {
  try {
    let {
      company,
      category,
      imageUrl,
      productName,
      price,
      rating,
      comment,
      createdAt,
    } = req.body;

    let { userMail } = req.user;

    let uploadedImages = [];

    req.files.forEach((eachFile) => uploadedImages.push(eachFile.filename));
    console.log(uploadedImages);

    let existingReview = await review.findOne({ productName, userMail });

    if (
      company &&
      category &&
      productName &&
      price &&
      rating &&
      comment &&
      userMail &&
      uploadedImages
    ) {
      if (existingReview) {
        res
          .status(406)
          .json({ message: "You have already made a review for product" });
      } else {
        let newReview = new review({
          company,
          category,
          imageUrl,
          productName,
          price,
          rating,
          comment,
          createdAt,
          userMail,
          uploadedImages,
        });
        await newReview.save();
        res.status(201).json(newReview);
      }
    } else {
      res.status(406).json({ message: "Please fill the form" });
    }
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

exports.getAllReviews = async (req, res) => {
  try {
    let allReviews = await review.find();
    res.status(200).json(allReviews);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getAllCategories = async (req, res) => {
  try {
    let searchKey = req.query.search;
    let query = {};

    // Only add filter if searchKey exists
    if (searchKey && searchKey.trim() !== "") {
      query.category = { $regex: searchKey, $options: "i" };
    }
    let Allreviews = await review.find(query);
    res.status(200).json(Allreviews);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getAllCompanies = async (req, res) => {
  try {
    let searchKey = req.query.search;
    let query = {};

    // Only add filter if searchKey exists
    if (searchKey && searchKey.trim() !== "") {
      query.company = { $regex: searchKey, $options: "i" };
    }
    let Allreviews = await review.find(query);
    res.status(200).json(Allreviews);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getHomeReviews = async (req, res) => {
  try {
    let reviews = await review.find().limit(3);
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getUserReviews = async (req, res) => {
  try {
    let { userMail } = req.user;

    let reviews = await review.find({ userMail: userMail });
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getSingleBook = async (req, res) => {
  try {
    let { id } = req.params;
    let reviews = await review.findOne({ _id: id });
    res.status(200).json(reviews);
  } catch (error) {
    console.log(error)
    res.status(500).json(error);
  }
};

exports.deleteReview = async (req, res) => {
  try {
    let { id } = req.params;
    await review.findByIdAndDelete(id);
    res.status(200).json({ message: "Successfully Deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

exports.editReview = async (req, res) => {
  try {
    let { company, category, imageUrl, productName, price, comment } = req.body;
    let { id } = req.params;

    let updateReview = await review.findByIdAndUpdate(
      { _id: id },
      { company, category, imageUrl, productName, price, comment }
    );
    res.status(200).json(updateReview)
  } catch (error) {
    console.log(error)
    res.status(500).json(error);
  }
};
