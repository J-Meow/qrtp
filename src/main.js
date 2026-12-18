import QRCode from "qrcode"

const inputTextEl = document.querySelector("#input")
const startButton = document.querySelector("#start")
const canvas = document.querySelector("canvas")

startButton.addEventListener("click", () => {
    const input = inputTextEl.value
    console.log(input)
    QRCode.toCanvas(
        canvas,
        [{ data: new TextEncoder().encode(input), mode: "byte" }],
        { version: 40, errorCorrectionLevel: "L" },
        (error) => {
            if (error) console.error(error)
            console.log("success!")
        },
    )
})
