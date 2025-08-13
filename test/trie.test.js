const AutoCompleteTrie = require('../model/trie');

// Test suite for AutoCompleteTrie addword function
describe('AutoCompleteTrie addword function', () => {
    let trie;

    // Setup: Create a new trie instance before each test
    beforeEach(() => {
        trie = new AutoCompleteTrie();
    });

    test('should add a single word correctly', () => {
        // Test adding a simple word
        trie.addword('hello');
        
        // Verify the word was added by checking if it can be found
        // (assuming you have a find method or can traverse the structure)
        expect(trie.firstChild.children['h']).toBeDefined();
        expect(trie.firstChild.children['h'].children['e']).toBeDefined();
        expect(trie.firstChild.children['h'].children['e'].children['l']).toBeDefined();
        expect(trie.firstChild.children['h'].children['e'].children['l'].children['l']).toBeDefined();
        expect(trie.firstChild.children['h'].children['e'].children['l'].children['l'].children['o']).toBeDefined();
        expect(trie.firstChild.children['h'].children['e'].children['l'].children['l'].children['o'].endOfWord).toBe(true);
    });

    test('should handle duplicate words gracefully', () => {
        // Add the same word twice
        trie.addword('test');
        trie.addword('test');
        
        // Verify the word structure is maintained
        expect(trie.firstChild.children['t']).toBeDefined();
        expect(trie.firstChild.children['t'].children['e']).toBeDefined();
        expect(trie.firstChild.children['t'].children['e'].children['s']).toBeDefined();
        expect(trie.firstChild.children['t'].children['e'].children['s'].children['t']).toBeDefined();
        expect(trie.firstChild.children['t'].children['e'].children['s'].children['t'].endOfWord).toBe(true);
    });

    test('should add multiple different words correctly', () => {
        // Add multiple words
        trie.addword('cat');
        trie.addword('dog');
        trie.addword('car');
        
        // Verify all words were added correctly
        // Check 'cat'
        expect(trie.firstChild.children['c']).toBeDefined();
        expect(trie.firstChild.children['c'].children['a']).toBeDefined();
        expect(trie.firstChild.children['c'].children['a'].children['t']).toBeDefined();
        expect(trie.firstChild.children['c'].children['a'].children['t'].endOfWord).toBe(true);
        
        // Check 'dog'
        expect(trie.firstChild.children['d']).toBeDefined();
        expect(trie.firstChild.children['d'].children['o']).toBeDefined();
        expect(trie.firstChild.children['d'].children['o'].children['g']).toBeDefined();
        expect(trie.firstChild.children['d'].children['o'].children['g'].endOfWord).toBe(true);
        
        // Check 'car' (should share 'c' and 'a' with 'cat')
        expect(trie.firstChild.children['c'].children['a'].children['r']).toBeDefined();
        expect(trie.firstChild.children['c'].children['a'].children['r'].endOfWord).toBe(true);
    });
});
