import QRCode from "qrcode"
import jsQR from "jsqr"

const inputTextEl = document.querySelector("#input")
const startButton = document.querySelector("#start")
const canvas = document.querySelector("canvas")

const video = document.createElement("video")
const videoCanvas = document.createElement("canvas")
const videoCtx = videoCanvas.getContext("2d", { willReadFrequently: true })
navigator.mediaDevices.getUserMedia({ video: true }).then(function (stream) {
    video.srcObject = stream
    video.setAttribute("playsinline", true)
    video.play()
    requestAnimationFrame(tick)
    document.body.appendChild(video)
})

function tick() {
    if (video.readyState === video.HAVE_ENOUGH_DATA) {
        videoCanvas.height = video.videoHeight
        videoCanvas.width = video.videoWidth
        videoCtx.drawImage(video, 0, 0, videoCanvas.width, videoCanvas.height)
        var imageData = videoCtx.getImageData(
            0,
            0,
            videoCanvas.width,
            videoCanvas.height,
        )
        var code = jsQR(imageData.data, imageData.width, imageData.height)
        if (code) {
            console.log(code.data)
        }
    }
    requestAnimationFrame(tick)
}

startButton.addEventListener("click", () => {
    const input = inputTextEl.value
    console.log(input)
    QRCode.toCanvas(
        canvas,
        [{ data: new TextEncoder().encode(input), mode: "byte" }],
        { version: 4, errorCorrectionLevel: "H" },
        (error) => {
            if (error) console.error(error)
            console.log("success!")
        },
    )
})
