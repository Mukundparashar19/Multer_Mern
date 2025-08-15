const express = require("express")
const datapattern = require("../schema/schema");
const multer = require("multer");
const path = require("path");

const myapp = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/images");
  },
  filename: (req, file, cb) => {
    cb(
      null,
      file.fieldname + "_" + Date.now() + path.extname(file.originalname)
    );
  },
});

const upload = multer({
  storage: storage,
});

myapp.post("/udImg", upload.single("photo"), async (req, res) => {
  const postdata = new datapattern({
    ...req.body,     
    photo: req.file ? `images/${req.file.filename}` : null,
  });
  await postdata.save();
  res.status(200).json({ status: 201, msg: "saved" });
});

myapp.get("/getImg", async(req,res) =>{
  const data = await datapattern.find()
  res.status(200).json(data)
})





module.exports = myapp;
