class SupportHandler{
    constructor(){
        if(new.target===SupportHandler){
            throw new Error ("Abstract class")
        }
        this.next=null
    }
    setNext(next){
        this.next=next
        return next
    }
    handle(t){
        if (this.canHandle(t)){
            this.process(t)
        } else if(this.next){
            this.next.handle(t)
        }else{
            console.log(`[${t.id}] Tiket hal qilinmadi: ${t.message}`)
        }
    }
    canHandle(t){
        throw new Error("canHandle() must be implemented")
    }
    process(t){
        throw new Error("process() must be implemented")
    }


}
module.exports=SupportHandler 