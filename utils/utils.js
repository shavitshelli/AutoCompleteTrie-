const VALIDCOMMANDS = ['add','find','complete','help','exit','use']


function isValidCommand(command){
    return VALIDCOMMANDS.includes(command.split(" ")[0])
}

function phraseCommand(command){
    return {commandName: command.split(' ')[0] , commandValue:command.split(' ').length >1 ? command.split(' ')[1] : '' }
}

module.exports = {
    isValidCommand,
    phraseCommand,
}