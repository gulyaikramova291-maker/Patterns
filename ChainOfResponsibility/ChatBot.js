const SupportHandler=require("./SupportHandler")
class ChatBot extends SupportHandler{
    canHandle(t){
        return t.level===1
    }
    process(t){
        console.log(`[Bot] Tiket #${t.id} hal qilindi: ${t.message}`)
    }
}
module.exports=ChatBot
                