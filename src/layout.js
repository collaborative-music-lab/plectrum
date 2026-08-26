// ============================================
// DRAGGABLE DIVIDER
// ============================================
const divider = document.getElementById('divider');
const leftPanel = document.querySelector('.left-panel');
const rightPanel = document.querySelector('.right-panel');
const container = document.querySelector('.container');

let isResizing = false;

divider.addEventListener('mousedown', () => {
    isResizing = true;
    divider.classList.add('active');
});

document.addEventListener('mousemove', (e) => {
    if (!isResizing) return;

    const containerRect = container.getBoundingClientRect();
    const newLeftWidth = e.clientX - containerRect.left;

    // Enforce minimum widths
    const minWidth = 200;
    if (newLeftWidth > minWidth && containerRect.width - newLeftWidth > minWidth) {
        leftPanel.style.flex = `0 0 ${newLeftWidth}px`;
        rightPanel.style.flex = `1`;
    }
});

document.addEventListener('mouseup', () => {
    isResizing = false;
    divider.classList.remove('active');
});

// Prevent text selection while dragging
document.addEventListener('selectstart', (e) => {
    if (isResizing) e.preventDefault();
});

// ============================================
// VIEW SWITCHING
// ============================================

// Left Panel View Switching
const leftViewSelect = document.getElementById('leftViewSelect');
leftViewSelect.addEventListener('change', (e) => {
    switchView('left', e.target.value);
});

// Right Panel View Switching
const rightViewSelect = document.getElementById('rightViewSelect');
rightViewSelect.addEventListener('change', (e) => {
    switchView('right', e.target.value);
});

// Switch View Function
function switchView(panel, viewId) {
    const panelElement = panel === 'left' ? leftPanel : rightPanel;
    const views = panelElement.querySelectorAll('.view');
    
    views.forEach(view => {
        view.classList.remove('active');
    });
    
    const activeView = panelElement.querySelector(`#${panel}-${viewId}`);
    if (activeView) {
        activeView.classList.add('active');
    }
}

// ============================================
// PRESERVE EDITOR STATE (Optional)
// ============================================
// Save editor content to sessionStorage
function saveEditorState() {
    const editors = document.querySelectorAll('.teeny-editor');
    editors.forEach((editor, index) => {
        sessionStorage.setItem(`editor-${index}`, editor.innerHTML);
    });
}

// Restore editor content from sessionStorage
function restoreEditorState() {
    const editors = document.querySelectorAll('.teeny-editor');
    editors.forEach((editor, index) => {
        const saved = sessionStorage.getItem(`editor-${index}`);
        if (saved) {
            editor.innerHTML = saved;
        }
    });
}

// Save state periodically
document.addEventListener('input', saveEditorState);
window.addEventListener('beforeunload', saveEditorState);

// Restore on load
restoreEditorState();