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

  async update({ response, request, params }: HttpContext) {
    try {
      const todo = await Todo.find(params.id)

      if (!todo) {
        return response.status(404).json({ message: 'تودو پیدا نشد!' })
      }

      const { title, description } = request.only(['title', 'description'])

      todo.title = title ?? todo.title
      todo.description = description ?? todo.description

      await todo.save()

      return response.status(200).json({
        message: 'تودو با موفقیت بروزرسانی شد.',
        data: todo,
      })
    } catch (error) {
      console.log(error)

      return response.status(500).json({
        message: 'خطایی در بروزرسانی رخ داد!',
        error: error.message,
      })
    }
  }

  async destroy({ response, params }: HttpContext) {
    try {
      const todo = await Todo.find(params.id)
      if (!todo) {
        return response.notFound({ message: 'تودو پیدا نشد!' })
      }
      await todo.delete()
      return response.ok({ message: 'تودو با موفقیت حذف شد.' })
    } catch (error) {
      console.log(error)
      return response.internalServerError({ message: 'خطا در حذف تودو!' })
    }
  }
}
