import { createTodo } from "./funcs/todos.js"

const submitBtnElem = document.querySelector('#submitBtn')

submitBtnElem.addEventListener('click', (event) => {
    event.preventDefault()
    createTodo()
})
