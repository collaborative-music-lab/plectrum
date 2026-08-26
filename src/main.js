import { AutoCompleteManager } from './autocomplete.js';


//Preload text
const value = 
`// hit alt+enter to run
// view output in developer console

function hello( name ) {
  console.log( name )
}

hello( 'teeny' )`

/******* MAIN ONLOAD ***********/
window.onload = function() {
  const b = teeny.create({ 
    flashColor:'black',
    flashTime: 100,
    value
  })

  AutoCompleteManager.init(b)

  b.subscribe( 'run', runEditorCode )
  b.subscribe( 'keydown', AutoCompleteManager.handleKeydown )
}

/****** Shared execution context for editor code *****/
const editorContext = {};

function runEditorCode(code) {
    try {
        // Transform declarations to assignments on editorContext
        let transformed = code;
        
        // Replace function declarations
        transformed = transformed.replace(
            /function\s+(\w+)\s*\(/g,
            'editorContext.$1 = function('
        );
        
        // Replace var/let/const declarations
        transformed = transformed.replace(
            /\b(var|let|const)\s+(\w+)\s*=/g,
            'editorContext.$2 ='
        );
        
        // Execute within editorContext scope using with()
        const fn = new Function('editorContext', `
            with(editorContext) {
                ${transformed}
            }
        `);
        
        fn(editorContext);
        
    } catch (err) {
        console.error('Code Error:', err.message);
    }
}

window.runEditorCode = runEditorCode;
window.editorContext = editorContext;