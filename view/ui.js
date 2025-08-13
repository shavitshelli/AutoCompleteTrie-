const utils = require('../utils/utils');

const promptSync = require('prompt-sync');
const prompt = promptSync()

function displayInitialWelcome(){
    console.log('=== AutoComplete Trie Console ===')
    console.log(`Type 'help' for commands`)
}


function getUserInput(){
    let command
    do{
        command = prompt('>>> ')
    }while(!utils.isValidCommand(command))
    return command 
}

module.exports = {
    getUserInput,
    displayInitialWelcome
}