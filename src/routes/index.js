const { Router } = require("express")
//const { path } = require("express/lib/application")
const router = Router()
const { unlink } = require("fs-extra")
const path = require("path")
const cloudinary = require("cloudinary")

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const Image = require("../models/Image")

router.get("/", async (req, res)=> {
    const images = await Image.find()
    res.render("index", { images })
})

router.get("/upload", (req, res)=> {
    res.render("upload")
})

router.post("/upload", async (req, res) => {
    
    const result = await cloudinary.v2.uploader.upload(req.file.path)
    //console.log(result)

    const image = new Image()
    image.title = req.body.title
    image.description = req.body.description
    image.imageURL = result.url
    image.filename = req.file.filename
    image.path = "/img/uploads/" + req.file.filename
    image.originalname = req.file.originalname
    image.mimetype = req.file.mimetype
    image.size = req.file.size
    image.public_id = result.public_id
    
    await image.save()

    await unlink(req.file.path)

    res.redirect("/")
})

router.get("/image/:id", async (req, res) => {
    const { id } = req.params
    const image = await Image.findById(id)
    //console.log(image)
    res.render("profile", {image})
})

router.get("/image/delete/:id", async (req, res) => {
    const { id } = req.params
    const image = await Image.findByIdAndDelete(id)
    const result = await cloudinary.v2.uploader.destroy(image.public_id)
    res.redirect("/")
})

module.exports = router