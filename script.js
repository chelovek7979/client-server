const resultElement = document.querySelector('.result')
const postForm = document.querySelector('.load-post')
console.log(document.querySelector('.createPost'))

const postIdInputElement = document.querySelector('#post-id')

postForm.addEventListener('submit',(event)=>{
    event.preventDefault()

    fetch(`http://localhost:3000/posts/${postIdInputElement.value}`)
      .then((response) => {

        if(!response.ok){
            const erroeMessage = response.status === 404 
            ? 'Пост ПО УКАЗАННОМУ ИНДЕТИФИКАТОРУ НЕ НАЙДЕНА'
            : 'что то пошло не так'
            
            throw new Error(erroeMessage)
        }


        return response.json()
    })
      .then((json) => {

        console.log(json)

        const {title, views}  = json

        resultElement.innerHTML = `
            <p>${title}, просмотров : ${views}</p>
        `
    })
    .catch((error)=>{
        resultElement.innerHTML = error.message
    })


})


const createPostFormElement = document.querySelector('.createPost')

createPostFormElement.addEventListener('submit', (event) => {
  event.preventDefault()

  const formData = new FormData(createPostFormElement)
  const formDataObject = Object.fromEntries(formData)

  fetch('http://localhost:3000/posts', {
    method: 'POST',
      headers: {
      'Content-Type': 'application/json',
      },
    body: JSON.stringify({
      ...formDataObject,
      views: 0,
    }),

  }).then((response) => {
    console.log('response:', response)

    return response.json()
  })
    .then((json) => {
      console.log('json:', json)
    })
})