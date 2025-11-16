function adicionarIngresso(id) {
  var nome = document.getElementById("filme" + id).innerText
  var inteira = parseInt(document.getElementById("inteira" + id).value)
  var meia = parseInt(document.getElementById("meia" + id).value)
  var horario = document.getElementById("horario" + id).value

  if (inteira === 0 && meia === 0) {
    alert("Escolha pelo menos 1 ingresso")
    return
  }

  var precoTotal = inteira * 25 + meia * 12.5

  var lista = document.getElementById("lista-ingressos")
  lista.innerHTML +=
    nome +
    " - Horário: " +
    horario +
    " - Inteira: " +
    inteira +
    " - Meia: " +
    meia +
    " - Total: R$" +
    precoTotal.toFixed(2) +
    "<br>"

  document.getElementById("inteira" + id).value = 0
  document.getElementById("meia" + id).value = 0
}
