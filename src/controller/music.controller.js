const musicModel = require("../models/music.model")
const jwt = require("jsonwebtoken")
const { uploadFile } = require("../services/storage.service")
const albemModel = require("../models/albem.model")





async function createMusic(req, res) {

    const { title } = req.body
    const file = req.file
    const result = await uploadFile(file.buffer.toString("base64"))

    const music = await musicModel.create({
        url: result.url,
        title,
        artist: req.user.id
    })

    res.status(201).json({
        message: "Music created successfully",
        music: {
            id: music._id,
            url: music.url,
            title: music.title,
            artist: music.artist,
        }
    })

}

async function createAlbem(req, res) {

    try {

        if (req.user.role !== "artist") {
            return res.status(401).json({
                message: "You are not able to access the albem"
            })
        }

        const { title, musics } = req.body

        const albem = await albemModel.create({
            title,
            artist: req.user.id,
            musics: musics
        })
        res.status(201).json({
            albem: {
                id: albem._id,
                title: albem.title,
                artist: albem.artist,
                musics: albem.musics
            }
        })

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Internal server error"
        })
    }

}

async function getAllMusic(req, res) {

    const musics = await musicModel.find()
    .skip(1)  // ye method suru ka skip rahenge uthna kar dega
    .limit(2) /// ye limit kar dega jisse pura ka pura music ek baar me nhi aayge
    .populate("artist", "username email")  // populate se artist ka be pura detail aa jayega or , laga kar jo value chaho wahi dekh sakte hoo

    res.status(200).json({
        message: "All Music Fetched Successfully",
        musics: musics
    })

}


async function getAllAlbum(req, res) {

    const albums = await albemModel.find().select("title artist").populate("artist", "username email")

    res.status(200).json({
        message: "All Album fetched",
        albums: albums
    })

}


async function getAlbumById(req, res) {
    try {
        const { albumById } = req.params;

        const album = await albemModel
            .findById(albumById)
            .populate("artist", "username email")
            .populate("musics");

        if (!album) {
            return res.status(404).json({
                message: "Album not found"
            });
        }

        res.status(200).json({
            message: "Album fetched successfully",
            album
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = { createMusic, createAlbem, getAllMusic, getAllAlbum, getAlbumById }