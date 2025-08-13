const { commandRefferer } = require("../model/refer");
const { phraseCommand } = require("../utils/utils");
const ui = require("../view/ui");

function main(){
    ui.displayInitialWelcome()
    while(true){
        const command = ui.getUserInput()
        const {commandName , commandvalue} = phraseCommand(command)
        const returnValue = commandRefferer(commandName,commandvalue)

    } 
}

main()


