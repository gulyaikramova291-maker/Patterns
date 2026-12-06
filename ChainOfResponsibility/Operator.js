const SupportHandler = require("./SupportHandler")
class Operator extends SupportHandler{
    canHandle(t){
        return t.level === 2
    }
    process(t){
        console.log(`[Оператор] T#${t.id} hal qilindi: ${t.message}`)
   }
}
module.exports = Operator
