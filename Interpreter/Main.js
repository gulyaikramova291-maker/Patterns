const NotExpression=require("./NotExpression")
const spamChecker=new NotExpression("spam")
const messages=[
    "Hello everyone",
    "This is spam",
    "Welcome to Java",
    "Spam message"
]
messages.forEach(message=>{
    console.log(message+":"+spamChecker.interpret(message))
})