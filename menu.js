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
    if(form){

form.addEventListener('submit', function (event) {
    event.preventDefault()

    const telefone = '5568999944286'    
    const input = this.querySelectorAll('input, msg')
    const mensagem = encodeURIComponent(
        `*Solicitação de serviços*\n\n` +
        `*Cliente:* ${this.nome.value}\n` +
        `*E-mail:* ${this.email.value}\n` + 
        `*Telefone:* ${this.telefone.value}\n` +
        `*Mensagem:* ${this.msg.value}`

    )
    const urlWhatsapp = `https://api.whatsapp.com/send?phone=${telefone}&text=${mensagem}`;
    window.open(urlWhatsapp, '_blank')
    this.request()

})

}
