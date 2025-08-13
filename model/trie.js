

class TrieNode {
    constructor(value='',children ={},endOfWord = false){
        this.value = value
        this.children = children
        this.endOfWord = endOfWord
    }
}

class AutoCompleteTrie {
    constructor(){
        this.firstChild = new TrieNode()
    }
    
    addword(word){
        let {currNode,index} = this._iterateMatchingNode(word)
        for(let j=index; j<word.length; j++){
            let endOfWord = j==word.length-1 ? true : false
            let newNode = new TrieNode(word[j],{},endOfWord)
            currNode.children[word[j]] = newNode
            currNode = newNode
        }
    }

    findword(word){
        let {currNode,index} = this._iterateMatchingNode(word)
        return currNode.endOfWord && index == word.length
    }

    _iterateMatchingNode(word){
        let i = 0
        let currNode = this.firstChild
        while(currNode.children.hasOwnProperty(word[i])){
            currNode = currNode.children[word[i]]
            i+=1
        }
        return {currNode:currNode, index:i}
    }
}

module.exports = AutoCompleteTrie