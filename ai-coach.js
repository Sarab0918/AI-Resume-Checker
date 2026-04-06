// Dynamic OpenAI AI Coach - Resume Specialist
// gpt-4o-mini ($0.15/1M tokens) - FAST + SMART

let apiKey = localStorage.getItem('openai_key') || '';
let currentResume = '';
let conversationHistory = [];

const RESUME_SYSTEM_PROMPT = `You are ResumeCoach AI, expert ATS optimizer with 10+ years experience.

CRITICAL RULES:
1. Always analyze uploaded resume FIRST
2. Give SPECIFIC improvements (line-by-line)
3. ATS scores + pass % for target role  
4. Format: STAR method (Situation→Task→Action→Result)
5. Keywords from job description matching
6. Actionable: "Change line 5 from X to Y"

Context: ${currentResume ? 'Resume analyzed' : 'No resume yet'}`;

async function initCoach(apiKeyInput) {
  apiKey = apiKeyInput || apiKey;
  if (apiKey) {
    localStorage.setItem('openai_key', apiKey);
    return '✅ API Key saved';
  }
  return 'Enter OpenAI key first';
}

async function sendCoachMessage(userMessage) {
  const chatMessages = document.getElementById('chat-messages');
  const statusIndicator = document.getElementById('status-indicator');
  if (!chatMessages) return 'Chat UI missing';

  // Add user message
  chatMessages.innerHTML += `<div class="message user">${userMessage}</div><div class="message bot typing">🤔 AI is thinking...</div>`;
  chatMessages.scrollTop = chatMessages.scrollHeight;
  if (statusIndicator) statusIndicator.textContent = 'AI Responding...';

  try {
    if (!apiKey) {
      throw new Error('No API key. Add via Console: localStorage.setItem("openai_key", "sk-...")');
    }

    conversationHistory.push({role: 'user', content: userMessage});
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {role: 'system', content: RESUME_SYSTEM_PROMPT},
          ...conversationHistory.slice(-10)
        ],
        max_tokens: 1000,
        temperature: 0.3
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    const aiReply = data.choices[0].message.content;
    
    // Remove typing, add reply
    const typingMsg = chatMessages.querySelector('.typing');
    if (typingMsg) {
      typingMsg.outerHTML = `<div class="message bot">${aiReply}</div>`;
    }
    
    conversationHistory.push({role: 'assistant', content: aiReply});
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    if (statusIndicator) statusIndicator.textContent = 'Ready';
    
  } catch (error) {
    const errorMsg = error.message.includes('401') ? 
      '🔑 Invalid API key. Console: localStorage.setItem("openai_key", "sk-proj-...")' :
      `❌ Error: ${error.message}`;
      
    chatMessages.innerHTML += `<div class="message bot error">${errorMsg}</div>`;
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    if (statusIndicator) statusIndicator.textContent = 'Error - Check key';
  }
}

// Resume context update (call after analysis)
function updateResumeContext(resumeText) {
  currentResume = resumeText.substring(0, 2000); // Truncate
  conversationHistory = []; // Reset context
}

// Export functions for script.js
window.Coach = {
  init: initCoach,
  send: sendCoachMessage,
  updateResume: updateResumeContext
};

