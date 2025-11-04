import type { HttpContext } from '@adonisjs/core/http'
import Room from '#models/room'

export default class RoomsController {
    /**
     * Get all rooms
     */
    async index({ response }: HttpContext) {
        const rooms = await Room.all()
        return response.json(rooms)
    }

    /**
     * Get a specific room
     */
    async show({ params, response }: HttpContext) {
        const room = await Room.find(params.id)
        if (!room) {
            return response.notFound({ message: 'Room not found' })
        }
        return response.json(room)
    }

    /**
     * Create a new room
     */
    async store({ request, response, session }: HttpContext) {
        const data = request.only(['title'])
        const room = await Room.create({ ...data, sessionId: session.sessionId })
        return response.created(room)
    }

    /**
     * Update a room
     */
    async update({ params, request, response, session }: HttpContext) {
        const room = await Room.find(params.id)
        if (!room) {
            return response.notFound({ message: 'Room not found' })
        }
        
        const data = request.only(['title'])
        room.merge({ ...data, sessionId: session.sessionId })
        await room.save()
        
        return response.json(room)
    }

    /**
     * Delete a room
     */
    async destroy({ params, response }: HttpContext) {
        const room = await Room.find(params.id)
        if (!room) {
            return response.notFound({ message: 'Room not found' })
        }
        
        await room.delete()
        return response.noContent()
    }
}