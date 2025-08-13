const { help } = require("yargs")
const AutoCompleteTrie = require("./trie")
const trie = new AutoCompleteTrie()

const functionRefferer = {
    add: word => trie.addword(word),
    find: word => trie.findword(word),
    complete: prefix => trie.predictWords(prefix),
    exit: exitApp,
    help: ()=> {return;},
    use: word => trie.useword(word),
}

function commandRefferer(commandName,commandvalue){
    return commandvalue? functionRefferer[commandName](commandvalue) :functionRefferer[commandName]()
}

function exitApp(){
    console.log('Goodbye!')
    process.exit(0)
}

module.exports = {
    commandRefferer
}