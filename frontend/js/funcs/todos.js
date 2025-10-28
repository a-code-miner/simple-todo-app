import { showSwal } from "./utils.js";

const BASE_URL = 'http://localhost:3333'

const getAllTodos = async () => {
    try {
            const response = await fetch(BASE_URL, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    const todos = await response.json()

    console.log(todos)

    const todoListElem = document.querySelector('#todoList')
    todoListElem.innerHTML = ''

    todos.forEach(todo => {
        const li = document.createElement('li')
        li.innerHTML = `
            <strong>${todo.title}</strong>
            <span style="display: block; margin-left: 20px;">${todo.description || 'بدون توضیح'}</span>
        `
        li.classList.add('todo-item')
        todoListElem.appendChild(li)
    })
    
    return todos
    } catch (error) {
        console.log(error)
        showSwal('خطا در دریافت لیست تودوها!', 'error', true, 'فهمیدم')
    }
}

const createTodo = async () => {
    const titleInputElem = document.querySelector('#titleInput')
    const descriptionInputElem = document.querySelector('#descriptionInput')

    const newTodo = {
        title: titleInputElem.value.trim(),
        description: descriptionInputElem.value.trim()
    }

    const response = await fetch(`${BASE_URL}/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newTodo)
    })

    const result = await response.json()

    console.log(result)

    if (response.ok) {
        showSwal('تودو با موفقیت ایجاد شد.', 'success', true, 'خوبه')
        getAllTodos()
        titleInputElem.value = ''
        descriptionInputElem.value = ''
    } else {
        showSwal('خطا در ایجاد تودوی جدید!', 'error', true, 'فهمیدم')
    }

    return result
}

export {getAllTodos, createTodo}
