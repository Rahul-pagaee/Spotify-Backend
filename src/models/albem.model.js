const mongoose = require("mongoose")

const albemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    musics: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "music"
    }],
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
})

const albemModel = mongoose.model("albem", albemSchema)

module.exports = albemModel