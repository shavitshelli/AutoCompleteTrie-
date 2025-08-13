const { commandRefferer } = require("../model/refer");
const { phraseCommand } = require("../utils/utils");
const ui = require("../view/ui");

function main(){
    ui.displayInitialWelcome()
    while(true){
        const command = ui.getUserInput()
        const {commandName , commandValue} = phraseCommand(command)
        const returnValue = commandRefferer(commandName,commandValue)
        ui.commandRefferer(commandName , commandValue , returnValue)
    } 

    // const returnValue1 = commandRefferer('add','cat')
    // ui.commandRefferer('add' , 'cat' , returnValue1)
    // const returnValue2 = commandRefferer('add','car')
    // ui.commandRefferer('add' , 'car' , returnValue2)
    // const returnValue3 = commandRefferer('add','card')
    // ui.commandRefferer('add' , 'card' , returnValue3)
    // const returnValue4 = commandRefferer('complete','ca')
    // ui.commandRefferer('complete' , 'ca' , returnValue4)


}

main()


