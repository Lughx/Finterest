const { path } = require("express/lib/application")
const { Schema, model } = require("mongoose")

const imageSchema = new Schema({
    title: { type: String },
    description: { type: String },
    imageURL: {type: String},
    filename: { type: String },
    path: { type: String },
    originalname: { type: String },
    mimetype: { type: String },
    size: { type: Number},
    created_at: { type: Date, default: Date.now()},
    public_id: {type: String}
})

module.exports = model("Image", imageSchema)