// Chatbot Functionality
let currentSessionMessages = [];
let sessionCounter = 5;

document.addEventListener('DOMContentLoaded', function() {
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const emptyState = document.getElementById('emptyState');
    const newChatBtn = document.getElementById('newChatBtn');
    const sessionItems = document.querySelectorAll('.session-item');
    const sessionsList = document.getElementById('sessionsList');

    // Auto-resize textarea
    chatInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 150) + 'px';
    });

    // Handle Enter key (Shift+Enter for new line)
    chatInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            chatForm.dispatchEvent(new Event('submit'));
        }
    });

    // Handle form submission
    chatForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const message = chatInput.value.trim();
        if (!message) return;

        // Hide empty state if visible
        if (emptyState) {
            emptyState.style.display = 'none';
        }

        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';
        chatInput.style.height = 'auto';

        // Simulate AI response
        setTimeout(() => {
            const responses = [
                'Processing quantum data... analyzing neural patterns...',
                'Based on advanced computational analysis, I can provide insights on this topic.',
                'Quantum mechanics and nanotechnology intersect in fascinating ways...',
                'The neural network patterns suggest multiple viable approaches.',
                'Analyzing molecular structure... generating predictive models...'
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, 'assistant');
        }, 1500);
    });

    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;
        
        messageDiv.appendChild(contentDiv);
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Store in current session
        currentSessionMessages.push({ text, sender });
    }

    // Session switching
    sessionItems.forEach(item => {
        item.addEventListener('click', function() {
            sessionItems.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            
            // Clear current messages
            const messages = chatMessages.querySelectorAll('.message');
            messages.forEach(msg => msg.remove());
            
            // Show empty state
            if (emptyState) {
                emptyState.style.display = 'flex';
            }
            
            currentSessionMessages = [];
            console.log('Switched to session:', this.dataset.session);
        });
    });

    // New chat button
    if (newChatBtn) {
        newChatBtn.addEventListener('click', function() {
            // Create new session
            const sessionItem = document.createElement('button');
            sessionItem.className = 'session-item';
            sessionItem.dataset.session = sessionCounter++;
            
            const sessionTitle = document.createElement('div');
            sessionTitle.className = 'session-title';
            sessionTitle.textContent = `New Conversation ${sessionCounter - 1}`;
            
            const sessionTime = document.createElement('div');
            sessionTime.className = 'session-time';
            sessionTime.textContent = 'Just now';
            
            sessionItem.appendChild(sessionTitle);
            sessionItem.appendChild(sessionTime);
            
            // Add click handler
            sessionItem.addEventListener('click', function() {
                document.querySelectorAll('.session-item').forEach(s => s.classList.remove('active'));
                this.classList.add('active');
                
                const messages = chatMessages.querySelectorAll('.message');
                messages.forEach(msg => msg.remove());
                
                if (emptyState) {
                    emptyState.style.display = 'flex';
                }
                
                currentSessionMessages = [];
            });
            
            // Add to list and activate
            if (sessionsList.firstChild) {
                sessionsList.insertBefore(sessionItem, sessionsList.firstChild);
            } else {
                sessionsList.appendChild(sessionItem);
            }
            
            document.querySelectorAll('.session-item').forEach(s => s.classList.remove('active'));
            sessionItem.classList.add('active');
            
            // Clear messages
            const messages = chatMessages.querySelectorAll('.message');
            messages.forEach(msg => msg.remove());
            
            if (emptyState) {
                emptyState.style.display = 'flex';
            }
            
            currentSessionMessages = [];
            console.log('Created new chat session');
        });
    }
});
