// Enhanced with Dynamic AI Coach Integration
// Original ATS + OpenAI Resume Coach

document.addEventListener('DOMContentLoaded', async function() {
  const resumeTextInput = document.getElementById('resume-text');
  const uploadInput = document.getElementById('file-input');
  const uploadArea = document.getElementById('upload-area');
  const loading = document.querySelector('.loading');
  const errorDiv = document.querySelector('.error');
  const scoreSection = document.querySelector('.score-section');
  const metricsGrid = document.querySelector('.metrics-grid');
  const analyzeAnotherBtn = document.getElementById('analyze-another-btn');
  const exportBtn = document.getElementById('export-pdf-btn');
  const themeToggle = document.getElementById('theme-toggle');

  // Dark Mode
  if (themeToggle) {
    const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
    
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const newTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      themeToggle.textContent = newTheme === 'dark' ? '🌙' : '☀️';
      localStorage.setItem('theme', newTheme);
    });
  }

  // Hide results initially
  [scoreSection, metricsGrid].forEach(el => {
    if (el) el.style.display = 'none';
  });

  await loadLibraries();

  // Event listeners
  if (uploadArea) uploadArea.addEventListener('click', () => uploadInput.click());
  if (uploadInput) uploadInput.addEventListener('change', handleFileUpload);
  if (analyzeAnotherBtn) analyzeAnotherBtn.addEventListener('click', () => location.reload());

  // Text analyze button
  const analyzeBtn = document.createElement('button');
  analyzeBtn.textContent = '🚀 Analyze Text';
  analyzeBtn.style.cssText = `width:100%;margin-top:0.75rem;padding:0.875rem;background:linear-gradient(135deg,var(--primary),#8b5cf6);color:white;border:none;border-radius:12px;font-weight:600;font-size:1rem;cursor:pointer;transition:all 0.3s;`;
  analyzeBtn.addEventListener('click', handleTextAnalysis);
  resumeTextInput.parentNode.appendChild(analyzeBtn);

  // AI Coach Integration
  const chatInput = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');
  if (chatInput && sendBtn && window.Coach) {
    // API Key prompt if not set
    if (!localStorage.getItem('openai_key')) {
      const key = prompt('Enter OpenAI API Key (sk-...):\nhttps://platform.openai.com/api-keys');
      if (key) await window.Coach.init(key);
    }

    sendBtn.addEventListener('click', () => {
      const message = chatInput.value.trim();
      if (message) {
        chatInput.value = '';
        window.Coach.send(message);
      }
    });

    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendBtn.click();
    });
  }

// Library loading + Particles
  async function loadLibraries() {
    await Promise.all([
      loadPDFJS(),
      loadJSPDF()
    ]);
    initInteractiveBackground();
  }

  // Interactive Particle Background (subtle, performant)
  function initInteractiveBackground() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
canvas.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none; mix-blend-mode: screen;';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const mouse = { x: 0, y: 0 };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
this.color = `hsla(${Math.random()*60 + 0}, 70%, 65%, 0.8)`;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        // Mouse attraction (subtle)
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          this.x += dx * 0.01;
          this.y += dy * 0.01;
        }
      }
      draw() {
        ctx.save();
ctx.globalAlpha = 0.8;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 20;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Create 50 subtle particles
    for (let i = 0; i < 50; i++) particles.push(new Particle());

    // Mouse move handler
    document.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    // Animation loop (60fps, performant)
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    }
    animate();

    // Resize handler
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  async function loadPDFJS() {
    return new Promise(resolve => {
      if (typeof pdfjsLib !== 'undefined') return resolve();
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      script.onload = () => {
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        resolve();
      };
      document.head.appendChild(script);
    });
  }

  async function loadJSPDF() {
    return new Promise(resolve => {
      if (window.jspdf) return resolve();
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      script.onload = () => resolve();
      document.head.appendChild(script);
    });
  }

  async function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    uploadArea.textContent = file.name;
    showLoading();
    
    try {
      const text = await extractText(file);
      const analysis = analyzeResume(text);
      displayResults(analysis, text);
    } catch (err) {
      showError(err.message);
    }
  }

  async function handleTextAnalysis() {
    const text = resumeTextInput.value.trim();
    if (!text) {
      alert('Paste resume text first!');
      return;
    }
    showLoading();
    try {
      const analysis = analyzeResume(text);
      displayResults(analysis, text);
    } catch (err) {
      showError(err.message);
    }
  }

  async function extractText(file) {
    const buffer = await file.arrayBuffer();
    if (file.name.toLowerCase().endsWith('.pdf')) {
      const pdf = await pdfjsLib.getDocument(buffer).promise;
      let text = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        text += content.items.map(item => item.str).join(' ') + '\n';
      }
      return text;
    }
    return new TextDecoder().decode(buffer);
  }

  function analyzeResume(text) {
    // Use ATSAnalyzer if available, fallback to simple
    if (window.ATSAnalyzer) {
      const analyzer = new window.ATSAnalyzer();
      return analyzer.analyze(text);
    }
    
    // Simple fallback
    const cleanText = text.toLowerCase().trim();
    const words = cleanText.split(/\s+/).filter(w => w.length > 2).length;
    
    const keywords = {
      structure: ['experience', 'education', 'skills', 'projects', 'summary'],
      tech: ['javascript', 'react', 'python', 'java', 'sql', 'aws', 'docker', 'git', 'node']
    };
    
    const scores = {
      structure: Math.min(100, keywords.structure.filter(k => cleanText.includes(k)).length * 20),
      keywords: Math.min(100, keywords.tech.filter(k => cleanText.includes(k)).length * 10),
      length: Math.max(0, 100 - Math.abs(words - 500) / 8),
      format: 75
    };
    
    const overall = (scores.structure * 0.3 + scores.keywords * 0.4 + scores.length * 0.15 + scores.format * 0.15);
    
    return {
      overall: Math.round(overall),
      scores,
      insights: {
        words,
        skills: keywords.tech.filter(k => cleanText.includes(k)),
        recs: getRecommendations(overall, words)
      }
    };
  }

  function getRecommendations(overall, words) {
    const recs = [];
    if (overall < 70) recs.push('Add Experience/Skills sections');
    if (words < 300) recs.push('Target 400-700 words');
    if (overall >= 85) recs.push('Excellent resume!');
    return recs.length ? recs : ['Great structure!'];
  }

  function displayResults(analysis, resumeText) {
    // Update Coach resume context
    if (window.Coach) {
      window.Coach.updateResume(resumeText);
    }

    // Coach - SAFE DOM access
    const chatMessages = document.getElementById('chat-messages');
    if (chatMessages) {
      chatMessages.innerHTML += '<div class="message bot"><strong>Coach:</strong> ✅ Resume analyzed (' + analysis.overall + '/100)! Ask how to improve for target role.</div>';
    }

    // Show sections
    [scoreSection, metricsGrid].forEach(el => {
      if (el) el.style.display = 'block';
    });
    if (exportBtn) exportBtn.style.display = 'inline-block';

    // Update UI (null-safe)
    const scoreBadge = document.querySelector('.score-badge');
    if (scoreBadge) scoreBadge.textContent = analysis.overall + '/100';

    // Chart (null-safe)
    const canvas = document.querySelector('.chart-container canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Structure', 'Keywords', 'Length', 'Format'],
          datasets: [{
            data: Object.values(analysis.scores || {}),
            backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { position: 'bottom' } }
        }
      });
    }

    // Scores (null-safe)
    document.querySelectorAll('.score-box').forEach(box => {
      const type = box.dataset.score;
      const score = (analysis.scores || {})[type];
      if (score !== undefined) {
        box.querySelector('.score-value').textContent = score + '%';
        const fill = box.querySelector('.score-fill');
        if (fill) fill.style.width = score + '%';
      }
    });

    // Recs (null-safe)
    const recList = document.getElementById('rec-list');
    if (recList && analysis.insights && analysis.insights.recs) {
      recList.innerHTML = analysis.insights.recs.map(r => `<li>→ ${r}</li>`).join('');
    }

    // PDF Export
    if (exportBtn) {
      exportBtn.onclick = () => {
        try {
          const { jsPDF } = window.jspdf;
          const doc = new jsPDF();
          
          doc.setFontSize(24);
          doc.text('AI Resume Report', 105, 20, { align: 'center' });
          doc.setFontSize(42);
          doc.setTextColor(16, 178, 129);
          doc.text(`${analysis.overall}/100`, 105, 60, { align: 'center' });
          
          let y = 100;
          doc.setFontSize(14);
          Object.entries(analysis.scores || {}).forEach(([k,v]) => {
            doc.text(`${k}: ${v}%`, 20, y);
            y += 10;
          });
          
          doc.text('Insights:', 20, y);
          y += 10;
          if (analysis.insights && analysis.insights.words) doc.text(`Words: ${analysis.insights.words}`, 20, y);
          y += 10;
          (analysis.insights.recs || []).forEach(tip => {
            y += 10;
            doc.text('• ' + tip, 25, y);
          });
          
          doc.save(`resume-score-${analysis.overall}.pdf`);
        } catch(e) {
          alert('PDF failed - use Print → Save as PDF');
        }
      };
    }
  }

  function showLoading() {
    if (loading) loading.style.display = 'block';
    if (errorDiv) errorDiv.style.display = 'none';
    if (scoreSection) scoreSection.style.display = 'none';
  }

  function showError(msg) {
    if (errorDiv) {
      errorDiv.textContent = msg;
      errorDiv.style.display = 'block';
    }
    if (loading) loading.style.display = 'none';
  }
});
