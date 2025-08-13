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

function commandRefferer(commandName , commandvalue , returnValue){
    switch (commandName){
        case 'add':
            displayAdd(commandvalue)
            break
        case 'find':
            displayFind(commandvalue, returnValue)
            break
        case 'complete':
            displayComplete(commandvalue, returnValue)
            break
        case 'help':
            displayhelp()
            break
        case 'use':
            displayUse(commandvalue , returnValue)
            break
        default:
            console.log(`Unknown command: ${commandName}`)
            console.log('Type "help" for available commands')
    }
}

function displayAdd(word){
    console.log(`✓ Added '${word}' to dictionary`)
}
function displayFind(word,returnValue){
    returnValue ? console.log(`✓ '${word}' exists in dictionary`): console.log(`✗ '${word}' not found in dictionary`)
}
function displayComplete(word,returnValue){
    console.log(`Suggestions for '${word}':`)
    if(returnValue && returnValue.length > 0) {
        returnValue.forEach(item => {
            console.log(`  ${item.word} (count: ${item.count})`)
        })
    }
}
function displayUse(word,returnValue){
    console.log(`✓ Incremented usage for'${word}' now ${returnValue}`)
}

function displayhelp(){
    console.log('\nCommands:')
    console.log('  add <word>      - Add word to dictionary')
    console.log('  find <word>     - Check if word exists')
    console.log('  complete <prefix> - Get completions')
    console.log('  help           - Show this message')
    console.log('  exit           - Quit program\n')
}

module.exports = {
    getUserInput,
    displayInitialWelcome,
    commandRefferer,
}