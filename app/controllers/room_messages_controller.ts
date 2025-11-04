import { HttpContext } from '@adonisjs/core/http'
import Room from '#models/room'
import Message from '#models/message'
import socket from '#services/socket'

export default class RoomMessagesController {
    async index({ request, response, session }: HttpContext) {
        const roomId = request.param('roomId')
        const messages = await Message.query()
            .where('room_id', roomId)
            .orderBy('created_at', 'desc')

        return response.json({ messages, sessionId: session.sessionId })
    }

    async store({ request, response, session }: HttpContext) {
        const roomId = request.param('roomId')
        const { content } = request.body()

        await Room.findByOrFail({ id: roomId })

        const message = await Message.create({
            roomId,
            sessionId: session.sessionId,
            content
        })

        socket.broadcast(Room.name, roomId, { message })
        
        return response.json(message)
    }
}