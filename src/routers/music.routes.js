const express = require("express")
const musiccontroller = require("../controller/music.controller")
const multer = require("multer")
const router = express.Router()
const authMiddleware = require("../middleware/auth.middleware")
const upload = multer({
    storage: multer.memoryStorage()
})

router.post("/upload", authMiddleware.authArtist, upload.single("music"), musiccontroller.createMusic)
router.post("/album", authMiddleware.authArtist, musiccontroller.createAlbem)
router.get("/", authMiddleware.authUser, musiccontroller.getAllMusic)
router.get("/album", authMiddleware.authUser, musiccontroller.getAllAlbum)
router.get("/album/:albumById", authMiddleware.authUser, musiccontroller.getAlbumById)

module.exports = router