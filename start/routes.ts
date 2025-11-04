/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import RoomsController from '#controllers/rooms_controller'
import RoomMessagesController from '#controllers/room_messages_controller'

router.resource('/rooms', RoomsController)
router.get('/rooms/:roomId/messages', [RoomMessagesController, 'index'])
router.post('/rooms/:roomId/messages', [RoomMessagesController, 'store'])

router.get('/', async () => {
  return {
    hello: 'world',
  }
})
