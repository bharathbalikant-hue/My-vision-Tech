// Placeholder API key - Replace with your actual key from your backend provider
const API_KEY = 'your-actual-api-key-here'; // e.g., from Firebase or OpenAI

// Chat display function
function addMessage(text, isUser = true) {
    const chat = document.getElementById('chat');
    const msg = document.createElement('div');
    msg.textContent = (isUser ? 'You: ' : 'Bot: ') + text;
    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
}

// Voice input using Web Speech API
document.getElementById('voiceBtn').addEventListener('click', () => {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US'; // Change language as needed
    recognition.start();
    
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.getElementById('textInput').value = transcript;
        addMessage(transcript, true);
        sendToBot(transcript);
    };
    
    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        addMessage('Voice input failed. Try again.', false);
    };
});

// Photo input with preview
document.getElementById('photoInput').addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const preview = document.getElementById('preview');
            preview.src = e.target.result;
            preview.style.display = 'block';
            sendToBot(null, file);
        };
        reader.readAsDataURL(file);
    }
});

// Send button for text or combined inputs
document.getElementById('sendBtn').addEventListener('click', () => {
    const text = document.getElementById('textInput').value.trim();
    if (text) {
        addMessage(text, true);
        sendToBot(text);
        document.getElementById('textInput').value = '';
    }
});

// Function to send data to your chatbot backend with API key
function sendToBot(text = null, file = null) {
    const formData = new FormData();
    if (text) formData.append('message', text);
    if (file) formData.append('photo', file);
    
    fetch('https://chatbot-codercadets.web.app/api/chat', { // Replace with your actual endpoint
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${API_KEY}` // API key in header for auth
        },
        body: formData
    })
    .then(response => {
        if (!response.ok) throw new Error('API request failed');
        return response.json();
    })
    .then(data => addMessage(data.reply, false)) // Assume bot response in data.reply
    .catch(error => {
        console.error('Error sending to bot:', error);
        addMessage('Sorry, something went wrong. Check your API key or connection.', false);
    });
}// Placeholder API key - Replace with your actual key from your backend provider
const API_KEY = 'your-actual-api-key-here'; // e.g., from Firebase or OpenAI

// Chat display function
function addMessage(text, isUser = true) {
    const chat = document.getElementById('chat');
    const msg = document.createElement('div');
    msg.textContent = (isUser ? 'You: ' : 'Bot: ') + text;
    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
}

// Voice input using Web Speech API
document.getElementById('voiceBtn').addEventListener('click', () => {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US'; // Change language as needed
    recognition.start();
    
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.getElementById('textInput').value = transcript;
        addMessage(transcript, true);
        sendToBot(transcript);
    };
    
    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        addMessage('Voice input failed. Try again.', false);
    };
});

// Photo input with preview
document.getElementById('photoInput').addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const preview = document.getElementById('preview');
            preview.src = e.target.result;
            preview.style.display = 'block';
            sendToBot(null, file);
        };
        reader.readAsDataURL(file);
    }
});

// Send button for text or combined inputs
document.getElementById('sendBtn').addEventListener('click', () => {
    const text = document.getElementById('textInput').value.trim();
    if (text) {
        addMessage(text, true);
        sendToBot(text);
        document.getElementById('textInput').value = '';
    }
});

// Function to send data to your chatbot backend with API key
function sendToBot(text = null, file = null) {
    const formData = new FormData();
    if (text) formData.append('message', text);
    if (file) formData.append('photo', file);
    
    fetch('https://chatbot-codercadets.web.app/api/chat', { // Replace with your actual endpoint
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${API_KEY}` // API key in header for auth
        },
        body: formData
    })
    .then(response => {
        if (!response.ok) throw new Error('API request failed');
        return response.json();
    })
    .then(data => addMessage(data.reply, false)) // Assume bot response in data.reply
    .catch(error => {
        console.error('Error sending to bot:', error);
        addMessage('Sorry, something went wrong. Check your API key or connection.', false);
    });
}