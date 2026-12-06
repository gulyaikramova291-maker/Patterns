const SupportHandler=require("./SupportHandler")
class Manager extends SupportHandler{
    canHandle(t){
        return t.level===3
    }
    process(t){
        console.log(`[Menejer] Tiket#${t.id} hal qilindi: ${t.message}`)
    }
}
module.exports=Manager