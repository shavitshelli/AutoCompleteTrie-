const VALIDCOMMANDS = ['add','find','complete','help','help','exit']


function isValidCommand(command){
    let isv = VALIDCOMMANDS.includes(command.split(" ")[0])
    //console.log(isv)
    return VALIDCOMMANDS.includes(command.split(" ")[0])
}

function phraseCommand(command){
    return {commandName: command.split(' ')[0] , commandValue:command.split(' ').length >1 ? command.split(' ')[1] : '' }
}

module.exports = {
    isValidCommand,
    phraseCommand,
}