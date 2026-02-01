let yazi = document.getElementById("yazi")
let son = document.getElementById("son")
let ekran = []

function bas() {
    if (yazi.value.trim() === "") return
    ekran.push(yazi.value)
    son.innerHTML = ""
    for (let i = 0; i < ekran.length; i++) {
        son.innerHTML += `<li><b>Amin:</b> ${ekran[i]}</li>`
    }
    yazi.value = ""
}