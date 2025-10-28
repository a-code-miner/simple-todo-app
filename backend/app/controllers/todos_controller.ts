import Todo from '#models/todo'
import type { HttpContext } from '@adonisjs/core/http'

export default class TodosController {
  async index({ response }: HttpContext) {
    const todos = await Todo.all()
    return response.ok(todos)
  }

  async create({ response, request }: HttpContext) {
    try {
      const { title, description } = request.only(['title', 'description'])
      if (!title || title.trim() === '') {
        return response.badRequest({ message: 'عنوان الزامی است!' })
      }
      const todo = await Todo.create({ title, description })
      return response.created({
        message: 'تودو با موفقیت ساخته شد.',
        data: todo,
      })
    } catch (error) {
      return response.internalServerError({
        message: 'مشکلی پیش آمده است!',
        error: error.message,
      })
    }
  }
}
