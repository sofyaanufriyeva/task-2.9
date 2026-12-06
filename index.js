async function loadResources() {
    const response = await fetch('./resources.json')
    return await response.json()
}

let resources = []

function renderResources(items, container) {
    container.replaceChildren()

    if (items.length === 0) {
        const empty = document.createElement('p')
        empty.textContent = 'Ничего не найдено'
        container.append(empty)
        return
    }

    items.forEach(resource => {
        const card = document.createElement('article')
        card.setAttribute('data-current', '')
        card.dataset.id = resource.id 

        const title = document.createElement('h2')
        title.textContent = resource.title

        const info = document.createElement('p')
        info.textContent = `${resource.category}, ${resource.free ? 'бесплатно' : 'платно'}, ${resource.duration} мин`

        const svgNS = 'http://www.w3.org/2000/svg'

        const likeBtn = document.createElement('button')
        likeBtn.setAttribute('data-like', '')
        likeBtn.type = 'button'
        likeBtn.classList.add('btn')
        likeBtn.setAttribute('aria-label', 'Добавить в избранное')
        likeBtn.setAttribute('aria-pressed', resource.isFavorite ? 'true' : 'false')

        if (resource.isFavorite) {
            likeBtn.style.backgroundColor = '#ffc0c0'
        }

        const likeSvg = document.createElementNS(svgNS, 'svg')
        likeSvg.setAttribute('width', '28')
        likeSvg.setAttribute('height', '28')

        const useLike = document.createElementNS(svgNS, 'use')
        useLike.setAttribute('href', './icons/like.svg#like-icon')

        likeSvg.append(useLike)
        likeBtn.append(likeSvg)

        const deleteBtn = document.createElement('button')
        deleteBtn.setAttribute('data-delete', '')
        deleteBtn.type = 'button'
        deleteBtn.classList.add('btn')
        deleteBtn.setAttribute('aria-label', 'Удалить')

        const deleteSvg = document.createElementNS(svgNS, 'svg')
        deleteSvg.setAttribute('width', '28')
        deleteSvg.setAttribute('height', '28')

        const useDelete = document.createElementNS(svgNS, 'use')
        useDelete.setAttribute('href', './icons/delete.svg#delete-icon')

        deleteSvg.append(useDelete)
        deleteBtn.append(deleteSvg)

        const buttonWrapper = document.createElement('div')
        buttonWrapper.classList.add('button__wrapper')
        buttonWrapper.append(likeBtn, deleteBtn)

        card.append(title, info, buttonWrapper)
        container.append(card)
    })
}

const container = document.querySelector('.resources')

container.addEventListener('click', (event) => {
    // target: где реально кликнули (иконка, кнопка, заголовок...)
    // currentTarget: на ком висит обработчик (контейнер)
    console.log('target:', event.target)
    console.log('currentTarget:', event.currentTarget)

    const clickedBtn = event.target.closest('button')
    console.log('closest button:', clickedBtn)

    if (clickedBtn === null) {
        return
    }

    const card = clickedBtn.closest('[data-current]')
    const id = card.dataset.id

    if (clickedBtn.hasAttribute('data-like')) {
        resources = resources.map(item => {
            return item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
        })
        console.log('Избранное переключено: ', id)
    }

    if (clickedBtn.hasAttribute('data-delete')) {
        resources = resources.filter(item => item.id !== id)
        console.log('Запись удалена: ', id)
    }

    renderResources(resources, container)
})

loadResources().then(data => {
    resources = data
    renderResources(resources, container)
})