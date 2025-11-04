import Room from '#models/room'
import socket from '#services/socket'

socket.channel(Room.name)