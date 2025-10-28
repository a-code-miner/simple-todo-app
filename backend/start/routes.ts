/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
const TodosController = () => import('#controllers/todos_controller')

router.get('/', [TodosController, 'index'])
router.post('/create', [TodosController, 'create'])
router.delete('/delete/:id', [TodosController, 'destroy'])
