const utils = require('../utils/utils');

const promptSync = require('prompt-sync');
const prompt = promptSync()

function displayInitialWelcome(){
    console.log('=== AutoComplete Trie Console ===')
    console.log(`Type 'help' for commands`)
}


function getUserInput(){
    let command
    while(!utils.isValidCommpand(command)){
        command = prompt('>>> ')
    }
    return command 
}

module.exports = {
    getUserInput,
    displayInitialWelcome
}