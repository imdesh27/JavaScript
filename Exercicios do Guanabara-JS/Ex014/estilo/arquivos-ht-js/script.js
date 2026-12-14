
function carregar() {
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    var hora = 8
    msg.innerHTML = `Agora são ${hora} horas.`
    if (hora >= 0 && hora < 12) {
        img.src = "estilo/foto_3_redonda.png"
        document.body.style.background = '#e2cd9f'

    } else if (hora >= 12 && hora < 18) {
        img.src = "estilo/foto_2_redonda.png"
        document.body.style.background = '#f17d00'

    } else {
        img.src = "estilo/foto_1_redonda.png"
        document.body.style.background = '#68655f'
    }

}
