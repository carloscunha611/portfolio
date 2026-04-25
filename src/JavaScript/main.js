/* User infos */
async function getGitHubProfileInfos() {
  const url = 'https://api.github.com/users/carloscunha611'

  try {
    const response = await fetch(url)
    if (!response.ok) return

    const data = await response.json()
    const userImage = document.getElementById('userImage')
    const userBio = document.getElementById('userBio')
    const commits = document.getElementById('commits')
    const followers = document.getElementById('followers')
    const following = document.getElementById('following')
    const userImageMobile = document.getElementById('userImageMobile')

    if (userImage) userImage.src = data.avatar_url
    if (userBio) userBio.textContent = data.bio
    if (commits) commits.textContent = data.public_repos
    if (followers) followers.textContent = data.followers
    if (following) following.textContent = data.following
    if (userImageMobile) userImageMobile.src = data.avatar_url
  } catch {
    // Ignora erro de rede para evitar quebra da interface.
  }
}

getGitHubProfileInfos()

/* Form e-mail */
class FormSubmit {
  constructor(settings) {
    this.settings = settings
    this.form = document.querySelector(settings.form)
    this.formButton = document.querySelector(settings.button)
    if (this.form) {
      this.url = this.form.getAttribute('action')
    }
    this.sendForm = this.sendForm.bind(this)
  }

  displaySuccess() {
    this.form.innerHTML = this.settings.success
    this.formButton = this.form.querySelector(this.settings.button)
  }

  displayError() {
    this.form.innerHTML = this.settings.error
    this.formButton = this.form.querySelector(this.settings.button)
  }

  getFormObject() {
    const formObject = {}
    const fields = this.form.querySelectorAll('[name]')
    fields.forEach(field => {
      formObject[field.getAttribute('name')] = field.value
    })
    return formObject
  }

  onSubmission(event) {
    event.preventDefault()
    this.formButton = this.form.querySelector(this.settings.button)
    if (!this.formButton) return
    this.formButton.disabled = true
    this.formButton.innerText = 'Enviando...'
  }

  async sendForm(event) {
    try {
      this.onSubmission(event)
      const response = await fetch(this.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(this.getFormObject())
      })

      if (!response.ok) {
        throw new Error('Falha ao enviar formulário')
      }

      this.displaySuccess()
    } catch {
      this.displayError()
      if (this.formButton) {
        this.formButton.disabled = false
        this.formButton.innerText = 'Enviar'
      }
    }
  }

  init() {
    if (this.form) this.form.addEventListener('submit', this.sendForm)
    return this
  }
}

const formComplete = `
<label for="name">Nome</label>
<input
  required
  id="name"
  type="text"
  name="name"
  autocomplete="off"
  placeholder="Digite seu nome aqui."
/>

<label for="email">E-mail</label>
<input
  required
  id="email"
  type="email"
  name="email"
  autocomplete="off"
  placeholder="Digite seu e-mail para contato."
/>

<label for="mensage">Mensagem</label>
<textarea
  required
  id="mensage"
  name="mensage"
  placeholder="Digite sua mensagem aqui."
></textarea>
<button class="contact button-contact" type="submit" data-button>
  Enviar
</button>
<input type="hidden" name="_captcha" value="false" />`

const formSubmit = new FormSubmit({
  form: '[data-form]',
  button: '[data-button]',
  success: `<h1 class='success' data-aos="fade-down">Mensagem enviada com <span class='success_'>sucesso</span>!</h1>
  ${formComplete}
  `,
  error: `<h1 class='error' data-aos="fade-down">Não foi possível enviar sua mensagem.</h1>
  ${formComplete}
  `
})
formSubmit.init()

/* MENU */
const updateMenuState = (aside, menuButton) => {
  const isCollapsed = aside.classList.contains('navBar-close')
  menuButton.classList.toggle('close', isCollapsed)
  document.body.classList.toggle('menu-collapsed', isCollapsed)
}

const menuClose = () => {
  const aside = document.getElementById('aside')
  const menuButton = document.getElementById('menubutton')

  if (!aside || !menuButton) return

  aside.classList.toggle('navBar-close')
  updateMenuState(aside, menuButton)
}

const invisibleView = document.querySelector('.invisibleView')
invisibleView?.addEventListener('click', () => {
  const menuButton = document.getElementById('menubutton')
  const aside = document.getElementById('aside')

  if (!aside || !menuButton) return

  aside.classList.add('navBar-close')
  updateMenuState(aside, menuButton)
})

const aside = document.getElementById('aside')
const menuButton = document.getElementById('menubutton')
if (aside && menuButton) {
  updateMenuState(aside, menuButton)
}

const navHeight = aside?.offsetHeight ?? 0

const changeMenuWhenScroll = () => {
  if (!aside) return

  if (window.scrollY >= navHeight) {
    aside.classList.add('scroll')
  } else {
    aside.classList.remove('scroll')
  }
}

const sections = document.querySelectorAll('main section[id]')

const activeMenuSection = () => {
  const checkpoint = window.pageYOffset + (window.innerHeight / 8) * 4

  for (const section of sections) {
    const sectionTop = section.offsetTop
    const sectionHeight = section.offsetHeight
    const sectionId = section.getAttribute('id')

    const checkpointStart = checkpoint >= sectionTop
    const checkpointEnd = checkpoint <= sectionTop + sectionHeight

    const menuItem = document.querySelector(
      `nav div.buttons ul li a[href*="${sectionId}"]`
    )

    if (menuItem) {
      menuItem.classList.toggle('active', checkpointStart && checkpointEnd)
    }
  }
}

window.addEventListener('scroll', () => {
  activeMenuSection()
  changeMenuWhenScroll()
})
activeMenuSection()
changeMenuWhenScroll()

/* website imagens */
const imagens = [
  {
    id: 'websiteImage1',
    imagemUrl: './src/assets/icons/ihuul-bg1.png',
    gifUrl: './src/assets/icons/gifs/ihuul-gif.gif'
  },
  {
    id: 'websiteImage2',
    imagemUrl: './src/assets/icons/halo-bg1.png',
    gifUrl: './src/assets/icons/gifs/halo-gif.gif'
  },
  {
    id: 'websiteImage3',
    imagemUrl: './src/assets/icons/bs-bg1.png',
    gifUrl: './src/assets/icons/gifs/bs-gif.gif'
  },
  {
    id: 'websiteImage4',
    imagemUrl: './src/assets/icons/projectFalcon-bg1.png',
    gifUrl: './src/assets/icons/gifs/projectFalcon-gif.gif'
  },
  {
    id: 'websiteImage8',
    imagemUrl: './src/assets/icons/habits-bg1.png',
    gifUrl: './src/assets/icons/gifs/habits-gif.gif'
  },
  {
    id: 'websiteImage9',
    imagemUrl: './src/assets/icons/halley-bg1.png',
    gifUrl: './src/assets/icons/gifs/halley-gif.gif'
  },
  {
    id: 'websiteImage10',
    imagemUrl: './src/assets/icons/quizz-bg1.png',
    gifUrl: './src/assets/icons/gifs/quizz-gif.gif'
  },
  {
    id: 'websiteImage11',
    imagemUrl: './src/assets/icons/cookEasy-bg1.png',
    gifUrl: './src/assets/icons/gifs/cookEasy-gif.gif'
  },
  {
    id: 'websiteImage12',
    imagemUrl: './src/assets/icons/noteHub-bg1.png',
    gifUrl: './src/assets/icons/gifs/noteHub-gif.gif'
  },
  {
    id: 'websiteImage13',
    imagemUrl: './src/assets/icons/tasks-bg1.png',
    gifUrl: './src/assets/icons/gifs/tasks-gif.gif'
  }
]

imagens.forEach(function (imagem) {
  const element = document.getElementById(imagem.id)
  if (!element) return

  const showGif = function () {
    element.setAttribute('src', imagem.gifUrl)
  }
  const showImage = function () {
    element.setAttribute('src', imagem.imagemUrl)
  }

  element.addEventListener('mouseover', showGif)
  element.addEventListener('mouseout', showImage)
  element.addEventListener('focus', showGif)
  element.addEventListener('blur', showImage)
})

/* swiper / portfolio responsive */
let swiperInstance = null

function toggleSwiperByViewport() {
  const shouldUseSwiper = window.innerWidth >= 1200

  if (shouldUseSwiper && !swiperInstance && typeof Swiper !== 'undefined') {
    swiperInstance = new Swiper('.swiper', {
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true
      }
    })
    return
  }

  if (!shouldUseSwiper && swiperInstance) {
    swiperInstance.destroy(true, true)
    swiperInstance = null
  }
}

toggleSwiperByViewport()
window.addEventListener('resize', toggleSwiperByViewport)

/* A11y e segurança */
const externalLinks = document.querySelectorAll('a[target="_blank"]')
externalLinks.forEach(link => {
  if (!link.getAttribute('rel')) {
    link.setAttribute('rel', 'noopener noreferrer')
  }
})
