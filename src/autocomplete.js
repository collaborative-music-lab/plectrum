export const AutoCompleteManager = {
    dropdown: null,
    editor: null,
    suggestions: [
        // Common Keywords
        'const', 'let', 'var',
        'function', 'async', 'await',
        'if', 'else', 'for', 'while', 'switch', 'case',
        'return', 'throw', 'try', 'catch', 'finally',
        'class', 'extends', 'new', 'this', 'super',
        
        // Common Methods
        'console.log', 'console.error',
        'document.getElementById', 'document.querySelector',
        'document.createElement', 'document.addEventListener',
        'Array.from', 'Object.keys', 'Object.values',
        'JSON.parse', 'JSON.stringify',
        'setTimeout', 'setInterval',
        
        // DOM Methods
        'addEventListener', 'removeEventListener',
        'appendChild', 'removeChild', 'remove',
        'classList.add', 'classList.remove', 'classList.toggle',
        'innerHTML', 'textContent', 'innerHTML',
        
        // Common Properties
        'length', 'value', 'style', 'classList', 'dataset',
        'innerText', 'textContent', 'children', 'parentElement'
    ],
    selectedIndex: 0,
    currentWord: '',
    
    init(editor) {
        AutoCompleteManager.editor = editor
        // editor.addEventListener('input', (e) => AutoCompleteManager.handleInput(e));
        // editor.addEventListener('keydown', (e) => AutoCompleteManager.handleKeydown(e));

        // AutoCompleteManager.handleInput = AutoCompleteManager.handleInput.bind(this);
        // AutoCompleteManager.handleKeydown = AutoCompleteManager.handleKeydown.bind(this);

        console.log('ac')
    },
      
    handleKeydown : (e) => {
        // First: Check for navigation/special keys
        if (AutoCompleteManager.dropdown) {
            switch(e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    AutoCompleteManager.selectedIndex = (AutoCompleteManager.selectedIndex + 1) % AutoCompleteManager.suggestions.length;
                    AutoCompleteManager.updateSelection();
                    return;  // Don't process further
                    
                case 'ArrowUp':
                    e.preventDefault();
                    AutoCompleteManager.selectedIndex = (AutoCompleteManager.selectedIndex - 1 + AutoCompleteManager.suggestions.length) % AutoCompleteManager.suggestions.length;
                    AutoCompleteManager.updateSelection();
                    return;
                    
                case 'Enter':
                    e.preventDefault();
                    AutoCompleteManager.selectCurrent();
                    return;
                    
                case 'Escape':
                    e.preventDefault();
                    AutoCompleteManager.hide();
                    return;
            }
        }


        console.log(e)

            // Second: After special keys handled, process text input
        // (need to get editor reference - how does your editor pass it?)
        const word = AutoCompleteManager.getCurrentWord(AutoCompleteManager.editor);
        AutoCompleteManager.currentWord = word;
        const suggestions = AutoCompleteManager.getSuggestions(word);
        
        if (suggestions.length > 0) {
            AutoCompleteManager.show(AutoCompleteManager.editor, suggestions);
        } else {
            AutoCompleteManager.hide();
        }
    },
    
    getCurrentWord: (editor) => {
        const selection = window.getSelection();
        if (!selection.rangeCount) return '';
        
        const range = selection.getRangeAt(0);
        const preCaretRange = range.cloneRange();
        preCaretRange.selectNodeContents(AutoCompleteManager.editor);
        preCaretRange.setEnd(range.endContainer, range.endOffset);
        
        const text = preCaretRange.toString();
        const match = text.match(/\b\w*$/);
        return match ? match[0] : '';
    },
    
    getSuggestions: (word) => {
        if (!word || word.length < 1) return [];
        
        const suggestions = new Set();
        
        // Add from editorContext
        Object.keys(editorContext).forEach(key => {
            if (key.toLowerCase().startsWith(word.toLowerCase())) {
                suggestions.add(key);
            }
        });
        
        // Add built-in suggestions
        builtInSuggestions.forEach(suggestion => {
            if (suggestion.toLowerCase().startsWith(word.toLowerCase())) {
                suggestions.add(suggestion);
            }
        });
        
        return Array.from(suggestions).sort();
    },
    
    show: (editor, suggestions) => {
        AutoCompleteManager.hide();
        
        if (suggestions.length === 0) return;
        
        AutoCompleteManager.suggestions = suggestions;
        AutoCompleteManager.selectedIndex = 0;
        
        // Create dropdown
        AutoCompleteManager.dropdown = document.createElement('div');
        AutoCompleteManager.dropdown.className = 'autocomplete-dropdown';
        
        suggestions.forEach((suggestion, index) => {
            const item = document.createElement('div');
            item.className = 'autocomplete-item';
            item.textContent = suggestion;
            item.dataset.index = index;
            
            if (index === 0) item.classList.add('selected');
            
            item.addEventListener('click', () => {
                AutoCompleteManager.selectSuggestion(suggestion);
            });
            
            item.addEventListener('mouseenter', () => {
                AutoCompleteManager.selectedIndex = index;
                AutoCompleteManager.updateSelection();
            });
            
            AutoCompleteManager.dropdown.appendChild(item);
        });
        
        // Position dropdown at cursor
        const rect = editor.getBoundingClientRect();
        AutoCompleteManager.dropdown.style.position = 'fixed';
        AutoCompleteManager.dropdown.style.top = (rect.top + 30) + 'px';
        AutoCompleteManager.dropdown.style.left = (rect.left + 20) + 'px';
        
        document.body.appendChild(AutoCompleteManager.dropdown);
    },
    
    selectCurrent: () => {
        if (AutoCompleteManager.suggestions.length > 0) {
            AutoCompleteManager.selectSuggestion(AutoCompleteManager.suggestions[AutoCompleteManager.selectedIndex]);
        }
    },
    
    selectSuggestion: (suggestion) => {
        const selection = window.getSelection();
        const range = selection.getRangeAt(0);
        
        // Replace the current word with suggestion
        range.setStart(range.endContainer, range.endOffset - AutoCompleteManager.currentWord.length);
        range.deleteContents();
        
        const textNode = document.createTextNode(suggestion + ' ');
        range.insertNode(textNode);
        
        // Move cursor after inserted text
        range.setStartAfter(textNode);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
        
        AutoCompleteManager.hide();
    },
    
    updateSelection: () => {
        document.querySelectorAll('.autocomplete-item').forEach((el, index) => {
            el.classList.toggle('selected', index === AutoCompleteManager.selectedIndex);
        });
    },
    
    hide: () => {
        if (AutoCompleteManager.dropdown) {
            AutoCompleteManager.dropdown.remove();
            AutoCompleteManager.dropdown = null;
            AutoCompleteManager.suggestions = [];
            AutoCompleteManager.selectedIndex = 0;
        }
    }
};