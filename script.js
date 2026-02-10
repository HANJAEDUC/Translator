// State Management
const state = {
    apiChoice: 'gemini',
    apiKey: '',
    currentDirection: 'ko-to-en', // 'ko-to-en' or 'en-to-ko'
    tone: 'formal',
    history: []
};

// DOM Elements
const elements = {
    apiChoice: document.getElementById('api-choice'),
    apiKey: document.getElementById('api-key'),
    saveKeyBtn: document.getElementById('save-key'),
    statusIndicator: document.getElementById('status-indicator'),
    leftText: document.getElementById('left-text'),
    rightText: document.getElementById('right-text'),
    leftTitle: document.getElementById('left-title'),
    rightTitle: document.getElementById('right-title'),
    leftCount: document.getElementById('left-count'),
    rightCount: document.getElementById('right-count'),
    translateBtn: document.getElementById('translate-btn'),
    translateIcon: document.getElementById('translate-icon'),
    swapBtn: document.getElementById('swap-btn'),
    clearLeft: document.getElementById('clear-left'),
    clearRight: document.getElementById('clear-right'),
    copyLeft: document.getElementById('copy-left'),
    copyRight: document.getElementById('copy-right'),
    toneButtons: document.querySelectorAll('.tone-btn'),
    historyList: document.getElementById('history-list'),
    clearHistory: document.getElementById('clear-history'),
    loadingOverlay: document.getElementById('loading-overlay'),
    toast: document.getElementById('toast')
};

// Initialize App
function init() {
    loadFromLocalStorage();
    setupEventListeners();
    updateUI();
}

// Load saved data from localStorage
function loadFromLocalStorage() {
    const savedApiChoice = localStorage.getItem('apiChoice');
    const savedApiKey = localStorage.getItem('apiKey');
    const savedHistory = localStorage.getItem('translationHistory');
    const savedTone = localStorage.getItem('tone');
    
    if (savedApiChoice) {
        state.apiChoice = savedApiChoice;
        elements.apiChoice.value = savedApiChoice;
    }
    
    if (savedApiKey) {
        state.apiKey = savedApiKey;
        elements.apiKey.value = savedApiKey;
        updateStatus(true);
    }
    
    if (savedHistory) {
        try {
            state.history = JSON.parse(savedHistory);
            renderHistory();
        } catch (e) {
            console.error('Failed to parse history:', e);
        }
    }
    
    if (savedTone) {
        state.tone = savedTone;
        elements.toneButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tone === savedTone);
        });
    }
}

// Save to localStorage
function saveToLocalStorage() {
    localStorage.setItem('apiChoice', state.apiChoice);
    localStorage.setItem('apiKey', state.apiKey);
    localStorage.setItem('translationHistory', JSON.stringify(state.history));
    localStorage.setItem('tone', state.tone);
}

// Setup Event Listeners
function setupEventListeners() {
    elements.apiChoice.addEventListener('change', handleApiChoiceChange);
    elements.saveKeyBtn.addEventListener('click', handleSaveKey);
    elements.translateBtn.addEventListener('click', handleTranslate);
    elements.swapBtn.addEventListener('click', handleSwap);
    
    elements.leftText.addEventListener('input', () => updateCharCount('left'));
    elements.rightText.addEventListener('input', () => updateCharCount('right'));
    
    elements.clearLeft.addEventListener('click', () => clearText('left'));
    elements.clearRight.addEventListener('click', () => clearText('right'));
    elements.copyLeft.addEventListener('click', () => copyText('left'));
    elements.copyRight.addEventListener('click', () => copyText('right'));
    
    elements.toneButtons.forEach(btn => {
        btn.addEventListener('click', () => handleToneChange(btn.dataset.tone));
    });
    
    elements.clearHistory.addEventListener('click', handleClearHistory);
    
    // Enter key to translate (Ctrl+Enter)
    elements.leftText.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            handleTranslate();
        }
    });
    
    elements.rightText.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            handleTranslate();
        }
    });
}

// Handle API choice change
function handleApiChoiceChange(e) {
    state.apiChoice = e.target.value;
    saveToLocalStorage();
    showToast(`${state.apiChoice.toUpperCase()} API로 변경되었습니다`, 'success');
}

// Handle save API key
function handleSaveKey() {
    const key = elements.apiKey.value.trim();
    
    if (!key) {
        showToast('API 키를 입력해주세요', 'error');
        return;
    }
    
    state.apiKey = key;
    saveToLocalStorage();
    updateStatus(true);
    showToast('API 키가 저장되었습니다', 'success');
}

// Update status indicator
function updateStatus(ready, message) {
    if (ready) {
        elements.statusIndicator.classList.add('ready');
        elements.statusIndicator.classList.remove('error');
        elements.statusIndicator.querySelector('.status-text').textContent = 
            message || `${state.apiChoice.toUpperCase()} API 준비 완료`;
    } else {
        elements.statusIndicator.classList.remove('ready');
        elements.statusIndicator.classList.add('error');
        elements.statusIndicator.querySelector('.status-text').textContent = 
            message || 'API 키를 입력해주세요';
    }
}

// Handle swap languages
function handleSwap() {
    // Swap direction
    state.currentDirection = state.currentDirection === 'ko-to-en' ? 'en-to-ko' : 'ko-to-en';
    
    // Swap text
    const tempText = elements.leftText.value;
    elements.leftText.value = elements.rightText.value;
    elements.rightText.value = tempText;
    
    // Update titles and icons
    updateUI();
    updateCharCount('left');
    updateCharCount('right');
    
    showToast('언어가 전환되었습니다', 'success');
}

// Update UI based on current direction
function updateUI() {
    if (state.currentDirection === 'ko-to-en') {
        elements.leftTitle.textContent = '이메일 한국어';
        elements.rightTitle.textContent = '이메일 영어';
        elements.translateIcon.textContent = '→';
        elements.leftText.placeholder = '한국어로 이메일을 입력하세요...';
        elements.rightText.placeholder = 'Translation will appear here...';
    } else {
        elements.leftTitle.textContent = '이메일 영어';
        elements.rightTitle.textContent = '이메일 한국어';
        elements.translateIcon.textContent = '←';
        elements.leftText.placeholder = 'Enter your email in English...';
        elements.rightText.placeholder = '번역된 내용이 여기에 표시됩니다...';
    }
}

// Handle translate
async function handleTranslate() {
    const sourceText = elements.leftText.value.trim();
    
    if (!sourceText) {
        showToast('번역할 텍스트를 입력해주세요', 'error');
        return;
    }
    
    if (!state.apiKey) {
        showToast('API 키를 먼저 입력해주세요', 'error');
        return;
    }
    
    elements.loadingOverlay.classList.add('active');
    elements.translateBtn.disabled = true;
    
    try {
        let translation;
        
        if (state.apiChoice === 'gemini') {
            translation = await translateWithGemini(sourceText);
        } else {
            translation = await translateWithChatGPT(sourceText);
        }
        
        elements.rightText.value = translation;
        updateCharCount('right');
        
        // Add to history
        addToHistory(sourceText, translation);
        
        showToast('번역이 완료되었습니다', 'success');
    } catch (error) {
        console.error('Translation error:', error);
        showToast(`번역 실패: ${error.message}`, 'error');
        updateStatus(false, 'API 오류 발생');
    } finally {
        elements.loadingOverlay.classList.remove('active');
        elements.translateBtn.disabled = false;
    }
}

// Translate with Gemini API
async function translateWithGemini(text) {
    const prompt = buildPrompt(text);
    
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${state.apiKey}`;
    
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: prompt
                }]
            }]
        })
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Gemini API 요청 실패');
    }
    
    const data = await response.json();
    return data.candidates[0].content.parts[0].text.trim();
}

// Translate with ChatGPT API
async function translateWithChatGPT(text) {
    const prompt = buildPrompt(text);
    
    const url = 'https://api.openai.com/v1/chat/completions';
    
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${state.apiKey}`
        },
        body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [{
                role: 'system',
                content: 'You are a professional business email translator specializing in clear, concise, and professional communication.'
            }, {
                role: 'user',
                content: prompt
            }],
            temperature: 0.3
        })
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'ChatGPT API 요청 실패');
    }
    
    const data = await response.json();
    return data.choices[0].message.content.trim();
}

// Build translation prompt
function buildPrompt(text) {
    const isKoreanToEnglish = state.currentDirection === 'ko-to-en';
    
    let toneDescription = '';
    switch (state.tone) {
        case 'formal':
            toneDescription = 'very formal and professional';
            break;
        case 'neutral':
            toneDescription = 'neutral and professional';
            break;
        case 'friendly':
            toneDescription = 'friendly yet professional';
            break;
    }
    
    if (isKoreanToEnglish) {
        return `Translate the following Korean business email to English. The translation should be:
- Clear, concise, and easy to understand
- ${toneDescription}
- In business English suitable for engineering/technical contexts
- Natural and native-sounding
- Free of unnecessary complexity

Korean text:
${text}

Provide ONLY the English translation, without any explanations or additional text.`;
    } else {
        return `Translate the following English business email to Korean. The translation should be:
- Clear and natural in Korean
- ${toneDescription}
- Appropriate for business communication
- Accurate and faithful to the original meaning

English text:
${text}

Provide ONLY the Korean translation, without any explanations or additional text.`;
    }
}

// Handle tone change
function handleToneChange(tone) {
    state.tone = tone;
    elements.toneButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tone === tone);
    });
    saveToLocalStorage();
    
    const toneNames = {
        'formal': '공식적',
        'neutral': '중립적',
        'friendly': '친근한'
    };
    
    showToast(`톤이 "${toneNames[tone]}"으로 변경되었습니다`, 'success');
}

// Update character count
function updateCharCount(side) {
    const textarea = side === 'left' ? elements.leftText : elements.rightText;
    const counter = side === 'left' ? elements.leftCount : elements.rightCount;
    const count = textarea.value.length;
    
    if (state.currentDirection === 'ko-to-en') {
        counter.textContent = side === 'left' ? `${count} 자` : `${count} chars`;
    } else {
        counter.textContent = side === 'left' ? `${count} chars` : `${count} 자`;
    }
}

// Clear text
function clearText(side) {
    const textarea = side === 'left' ? elements.leftText : elements.rightText;
    textarea.value = '';
    updateCharCount(side);
    showToast('텍스트가 삭제되었습니다', 'success');
}

// Copy text
async function copyText(side) {
    const textarea = side === 'left' ? elements.leftText : elements.rightText;
    const text = textarea.value;
    
    if (!text) {
        showToast('복사할 텍스트가 없습니다', 'error');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(text);
        showToast('클립보드에 복사되었습니다', 'success');
    } catch (err) {
        console.error('Failed to copy:', err);
        showToast('복사에 실패했습니다', 'error');
    }
}

// Add to history
function addToHistory(source, translation) {
    const historyItem = {
        id: Date.now(),
        date: new Date().toLocaleString('ko-KR'),
        direction: state.currentDirection,
        source: source,
        translation: translation,
        tone: state.tone
    };
    
    state.history.unshift(historyItem);
    
    // Keep only last 50 items
    if (state.history.length > 50) {
        state.history = state.history.slice(0, 50);
    }
    
    saveToLocalStorage();
    renderHistory();
}

// Render history
function renderHistory() {
    if (state.history.length === 0) {
        elements.historyList.innerHTML = '<p class="empty-history">번역 내역이 없습니다</p>';
        return;
    }
    
    elements.historyList.innerHTML = state.history.map(item => `
        <div class="history-item" data-id="${item.id}">
            <div class="history-meta">
                <span class="history-direction">
                    ${item.direction === 'ko-to-en' ? '한국어 → 영어' : '영어 → 한국어'}
                    (${getToneName(item.tone)})
                </span>
                <span class="history-date">${item.date}</span>
            </div>
            <div class="history-content">
                <div class="history-text">${escapeHtml(item.source)}</div>
                <div class="history-arrow">→</div>
                <div class="history-text">${escapeHtml(item.translation)}</div>
            </div>
        </div>
    `).join('');
    
    // Add click handlers to history items
    document.querySelectorAll('.history-item').forEach(item => {
        item.addEventListener('click', () => {
            const id = parseInt(item.dataset.id);
            loadHistoryItem(id);
        });
    });
}

// Get tone name in Korean
function getToneName(tone) {
    const names = {
        'formal': '공식적',
        'neutral': '중립적',
        'friendly': '친근한'
    };
    return names[tone] || tone;
}

// Load history item
function loadHistoryItem(id) {
    const item = state.history.find(h => h.id === id);
    if (!item) return;
    
    // Set direction
    state.currentDirection = item.direction;
    
    // Set texts
    elements.leftText.value = item.source;
    elements.rightText.value = item.translation;
    
    // Set tone
    state.tone = item.tone;
    elements.toneButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tone === item.tone);
    });
    
    updateUI();
    updateCharCount('left');
    updateCharCount('right');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    showToast('히스토리에서 불러왔습니다', 'success');
}

// Clear history
function handleClearHistory() {
    if (!confirm('모든 번역 히스토리를 삭제하시겠습니까?')) {
        return;
    }
    
    state.history = [];
    saveToLocalStorage();
    renderHistory();
    showToast('히스토리가 삭제되었습니다', 'success');
}

// Show toast notification
function showToast(message, type = 'success') {
    elements.toast.textContent = message;
    elements.toast.className = `toast ${type}`;
    elements.toast.classList.add('show');
    
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 3000);
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
