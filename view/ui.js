const utils = require('../utils/utils');

const promptSync = require('prompt-sync');
const prompt = promptSync()

function displayInitialWelcome(){
    console.log('=== AutoComplete Trie Console ===')
    console.log(`Type 'help' for commands`)
}


function getUserInput(){
    try {
        const command = prompt('>>> ')
        return command ? command.trim() : ''
    } catch (error) {
        console.error('Error reading input:', error.message)
        return 'exit'
    }
}

module.exports = {
    getUserInput,
    displayInitialWelcome
}