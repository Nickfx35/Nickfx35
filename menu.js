let btnMenu = document.getElementById('btn-menu')
let menu = document.getElementById('menu-mobile')
let overlay = document.getElementById('overlay-menu')

btnMenu.addEventListener('click', () => {
    menu.classList.add('abrir-menu')
})

menu.addEventListener('click', () => {
    menu.classList.remove('abrir-menu')
})

overlay.addEventListener('click', () => {
    menu.classList.remove('abrir-menu')
})

const form = document.getElementById('formulario')

form.addEventListener('submit', function(event){
    event.preventDefault()

const telefone = '5568999944286'

const nome = form.nome.value
const mensagemTexto = form.mensagem.value

const texto = 'Olá!Meu nome é *${nome}*.\n\n$${mensagemTexto}'

const textoCodificado = encodeURIComponent(texto)

const urlWhatsapp = `https://api.whatsapp.com/send?phone=${telefone}&text=${textoCodificado}`;
window.open(urlWhatsapp, '_blank')
})
