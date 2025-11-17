const express = require("express");
const authController = require("./controllers/authController");
const jwtMiddleware = require("./middlewares/JWTmiddleware");
const upload = require("./middlewares/multerMiddleware");
const reviewController = require("./controllers/reviewController");
const userController = require("./controllers/userController");
const router = express.Router();

router.post("/register", authController.registerUser);

router.post("/login", authController.loginUser);

router.post("/google-auth", authController.googleAuth);

router.post(
  "/createReview",
  jwtMiddleware,
  upload.array("ReviewPictures"),
  reviewController.addReview
);

router.get("/getAllReviews", jwtMiddleware, reviewController.getAllReviews);

router.get("/getAllCategories",jwtMiddleware,reviewController.getAllCategories)

router.get("/getAllCompanies",jwtMiddleware,reviewController.getAllCompanies)

router.put('/:id/editReview',jwtMiddleware,reviewController.editReview)

router.get("/getHomeReviews", reviewController.getHomeReviews);

router.put(
  "/:id/updateUser",
  jwtMiddleware,
  upload.single("profile"),
  userController.editUser
);

router.get("/getUserReview", jwtMiddleware, reviewController.getUserReviews);

router.get("/:id/getSingleBook", jwtMiddleware, reviewController.getSingleBook);

router.get("/allUser", jwtMiddleware, userController.getAllUsers);

router.delete(
  "/:id/deleteReview",
  jwtMiddleware,
  reviewController.deleteReview
);
module.exports = router;
