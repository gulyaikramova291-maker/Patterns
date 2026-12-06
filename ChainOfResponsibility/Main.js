const Ticket = require("./Ticket")
const ChatBot = require("./ChatBot")
const Operator = require("./Operator")
const Manager = require("./Manager")

const bot = new ChatBot()
const operator = new Operator()
const manager = new Manager()

bot.setNext(operator).setNext(manager)

const tickets = [
    new Ticket(1, "Parolni qanday o'zgartiraman?", 1),
    new Ticket(2, "To'lov o'tmadi", 2),
    new Ticket(3, "Pulni qaytarish", 3),
    new Ticket(4, "Ma'lumotlar sizib chiqdi", 4)
    
]
tickets.forEach(ticket => {
    bot.handle(ticket)
})
