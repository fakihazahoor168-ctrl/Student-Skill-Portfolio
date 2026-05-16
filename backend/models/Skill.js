const mongoose = require("mongoose")

const skillSchema = new mongoose.Schema({
    skillName: {
        type: String,
        required: true
    },

    skillLevel: {
        type: String,
        required: true
    },

    project: {
        type: String,
        required: true
    },

    certificate: {
        type: String,
        required: true
    }
})

module.exports = mongoose.model("Skill", skillSchema)