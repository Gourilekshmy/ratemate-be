const multer = require("multer");

const storage = multer.diskStorage({
  //path to store the file
  destination: (req, file, callback) => {
    callback(null, "./uploads");
  },
  //to provide custom name to files
  filename: (req, file, callback) => {
    let date = Date.now();
    callback(null, `Review-${date}-${file.originalname}`);
  },
});

const fileFilter = (req, file, callback) => {
  if (
    file.mimetype == "image/png" ||
    file.mimetype == "image/jpeg" ||
    file.mimetype == "image/jpg"
  ) {
    callback(null, true);
    //return true to callback
  } else {
    callback(null, false);
    return callback(new Error("Please upload png/jpeg/jpg images only"));
    //return false to callback and throw a error
  }
};

const upload = multer({ storage, fileFilter });

module.exports =upload
