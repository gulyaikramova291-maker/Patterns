const Expression=require("./Expression")

class NotExpression extends Expression{
    constructor(word){
        super()
        this.word=word
    }
    interpret(message){
        return !message.toLowerCase().includes(this.word.toLowerCase())
    }
}
module.exports=NotExpression