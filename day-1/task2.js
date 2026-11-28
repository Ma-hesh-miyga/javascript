let colorcodes = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "a", "b", "c", "d", "e", "f"]
let display = document.getElementById("display")
let colorunit = document.getElementById("color-unit")

const changeColor = () => {
    let colorcode = "#"

    for (let i = 0; i < 6; i++){
        let randno = Math.floor(Math.random() * 16)

        colorcode += colorcodes[randno]
    }
    display.style.backgroundColor = colorcode
    colorunit.innerHTML = colorcode
}