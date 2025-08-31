

const info = document.querySelector('.info')

async function getData() {
    const response = await fetch('https://rickandmortyapi.com/api/character')
    const data = await response.json();
    console.log(data)
    data.results.forEach((res)=>createCard(res))
}
getData()

function createCard(data) {
    const card = document.createElement('div')
    card.classList.add('card')

    const img = document.createElement('img')
    img.src = data.image

    const name = document.createElement('h2')
    name.innerText = data.name

    const status = document.createElement('p')
    status.innerText = `Status: ${data.status}`

    const species = document.createElement('p')
    species.innerText = `Species: ${data.species}`

    card.appendChild(img)
    card.appendChild(name)
    card.appendChild(species)
    card.appendChild(status)

    info.appendChild(card)
}
