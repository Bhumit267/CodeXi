const multer = require("multer");
const { randomUUID } = require("node:crypto");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./public/temp")
    },
    filename: function (req, file, cb) {
      
      cb(null, randomUUID())
    }
  })
  

const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024, files: 1 } });

module.exports = {upload}
