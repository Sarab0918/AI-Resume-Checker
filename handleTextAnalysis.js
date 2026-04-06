// Add this function to script.js - Text Analysis Handler
async function handleTextAnalysis() {
  const text = resumeTextInput.value.trim();
  if (!text) {
    alert('Please paste your resume text first!');
    return;
  }
  
  loading.style.display = 'block';
  error.style.display = 'none';
  scoreSection.style.display = 'none';
  
  try {
    const analysis = await analyzeResume(text);
    displayResults(analysis);
  } catch (err) {
    console.error(err);
    error.textContent = 'Analysis failed: ' + err.message;
    error.style.display = 'block';
  } finally {
    loading.style.display = 'none';
  }
}

// Make globally available
window.handleTextAnalysis = handleTextAnalysis;

