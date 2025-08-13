

class TrieNode {
    constructor(value='',children ={},endOfWord = false){
        this.value = value
        this.children = {}
        this.endOfWord = endOfWord
    }
}

class AutoCompleteTrie {
    constructor(){
        this.firstChild = new TrieNode()
        this.words = {}
    }
    
    addword(word){
        let {currNode,index} = this._iterateMatchingNode(word)
        for(let j=index; j<word.length; j++){
            let endOfWord = j==word.length-1 ? true : false
            let newNode = new TrieNode(word[j],{},endOfWord)
            currNode.children[word[j]] = newNode
            currNode = newNode
        }
        //if a longer word already exists in the dict and this word is a small part of it 
        if(index == word.length){
            currNode.endOfWord = true
        }
        this.words[word] = 0
    }

    useword(word){
        this.words[word]+=1
        return this.words[word]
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

    _allWordsHelper(prefix, node, allWords=[]){
        if (node.endOfWord){ 
            allWords.push(prefix)
            if (this._isChildrenEmpty(node)){
                return ;
            }
        }
        for (let key in node.children){
            let newPrefix = prefix+node.children[key].value
            this._allWordsHelper(newPrefix,node.children[key],allWords)
        } 
    }

    _isChildrenEmpty(currNode){
        let isEmpty = true;
        for (let key in currNode.children) {
            isEmpty = false;
            break; // Exit as soon as we find one property
        }
        return isEmpty
    }

    predictWords(prefix){
        let addwords = []
        let {currNode,index} = this._iterateMatchingNode(prefix)
        this._allWordsHelper(prefix,currNode,addwords)
        return addwords.map(w => {
            return {word:w,count:this.words[w]}
        })
    }
}

module.exports = AutoCompleteTrie