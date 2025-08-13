const { commandRefferer } = require("../model/refer");
const { phraseCommand } = require("../utils/utils");
const ui = require("../view/ui");

function main(){
    ui.displayInitialWelcome()
    while(true){
        const command = ui.getUserInput()
        const {commandName , commandValue} = phraseCommand(command)
        console.log(commandName , commandValue)
        const returnValue = commandRefferer(commandName,commandValue)
        ui.commandRefferer(commandName , commandValue , returnValue)
    } 
}

main()


