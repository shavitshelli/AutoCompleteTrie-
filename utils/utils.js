const VALIDCOMMANDS = ['add','find','complete','help','help','exit']


function isValidCommpand(command){
    return VALIDCOMMANDS.includes(command.split(" ")[0])
}

function phraseCommpand(command){

}

module.exports = {
    isValidCommpand,
    phraseCommpand
}