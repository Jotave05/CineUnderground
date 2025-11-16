votos = []

function votar(id) {
  if (votos.indexOf(id) != -1) {
    window.alert("Você já votou nesse filme!")
    return
  }

  if (votos.length >= 2) {
    window.alert("Você já votou 2 vezes!")
    return
  }

  c = document.getElementById("contador" + id)
  c.innerText = "Votos: " + (parseInt(c.innerText.split(" ")[1]) + 1)

  votos.push(id)
}
