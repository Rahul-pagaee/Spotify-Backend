const { ImageKit } = require("@imagekit/nodejs")

const ImageKitClient = new ImageKit({
    privateKey: "private_ICP4BAu/F1PeEWW+fAO6eKbZRrA="
})


async function uploadFile(file) {
    const result = await ImageKitClient.files.upload({
        file,
        fileName: "music_" + Date.now(),
      folder: "/BACKEND_PROJECT/music"
        
    })
    return result
}

module.exports = { uploadFile }