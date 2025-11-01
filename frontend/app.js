const API_BASE = '/orgchem/api';

let currentProblem = null;
let ketcherFrame = null;
let ketcherReady = false;
let currentInputMode = 'draw'; // 'draw' or 'smiles'

// DOM elements
const newProblemBtn = document.getElementById('newProblemBtn');
const submitBtn = document.getElementById('submitBtn');
const validateBtn = document.getElementById('validateBtn');
const nextProblemBtn = document.getElementById('nextProblemBtn');
const problemSection = document.getElementById('problemSection');
const resultSection = document.getElementById('resultSection');
const answerInput = document.getElementById('answerInput');
const drawTab = document.getElementById('drawTab');
const smilesTab = document.getElementById('smilesTab');
const drawingInterface = document.getElementById('drawingInterface');
const smilesInterface = document.getElementById('smilesInterface');
const clearBtn = document.getElementById('clearBtn');
const getSmilesBtn = document.getElementById('getSmilesBtn');

// Initialize Ketcher iframe and load topics when page loads
window.addEventListener('DOMContentLoaded', () => {
    ketcherFrame = document.getElementById('ketcher-iframe');
    
    if (ketcherFrame) {
        // Wait for iframe to load
        ketcherFrame.addEventListener('load', () => {
            // Give Ketcher more time to fully initialize and check if it's actually ready
            let attempts = 0;
            const checkKetcher = setInterval(() => {
                attempts++;
                try {
                    if (ketcherFrame.contentWindow && ketcherFrame.contentWindow.ketcher) {
                        ketcherReady = true;
                        clearInterval(checkKetcher);
                        console.log('Ketcher iframe loaded and ready');
                    } else if (attempts > 20) {
                        clearInterval(checkKetcher);
                        console.error('Ketcher failed to initialize after 10 seconds');
                    }
                } catch (e) {
                    if (attempts > 20) {
                        clearInterval(checkKetcher);
                        console.error('Cannot access Ketcher iframe:', e);
                    }
                }
            }, 500);
        });
    } else {
        console.error('Ketcher iframe not found');
    }
    
    // Load available topics
    loadTopics();
});

// Load available reaction topics
async function loadTopics() {
    try {
        const response = await fetch(`${API_BASE}/problems/topics`);
        const data = await response.json();
        
        const topicSelect = document.getElementById('topicSelect');
        topicSelect.innerHTML = ''; // Clear existing options
        
        data.topics.forEach(topic => {
            const option = document.createElement('option');
            option.value = topic.id;
            option.textContent = `${topic.name} (Level ${topic.difficulty})`;
            topicSelect.appendChild(option);
        });
        
        console.log('Loaded topics:', data.topics.length);
    } catch (error) {
        console.error('Error loading topics:', error);
    }
}

// Helper function to get Ketcher instance from iframe
function getKetcher() {
    if (!ketcherFrame) {
        console.log('Ketcher frame not found');
        return null;
    }
    try {
        const ketcher = ketcherFrame.contentWindow.ketcher;
        if (ketcher) {
            // Mark as ready if we can access it
            ketcherReady = true;
            return ketcher;
        }
        console.log('Ketcher not yet available in iframe');
        return null;
    } catch (error) {
        console.error('Cannot access Ketcher:', error);
        return null;
    }
}

// Event listeners
newProblemBtn.addEventListener('click', loadNewProblem);
submitBtn.addEventListener('click', submitAnswer);
validateBtn.addEventListener('click', validateSmiles);
nextProblemBtn.addEventListener('click', loadNewProblem);
drawTab.addEventListener('click', () => switchInputMode('draw'));
smilesTab.addEventListener('click', () => switchInputMode('smiles'));
clearBtn.addEventListener('click', clearDrawing);
getSmilesBtn.addEventListener('click', displayGeneratedSmiles);

// Switch between drawing and SMILES input modes
function switchInputMode(mode) {
    currentInputMode = mode;
    
    if (mode === 'draw') {
        drawTab.classList.add('active');
        smilesTab.classList.remove('active');
        drawingInterface.style.display = 'block';
        smilesInterface.style.display = 'none';
    } else {
        smilesTab.classList.add('active');
        drawTab.classList.remove('active');
        smilesInterface.style.display = 'block';
        drawingInterface.style.display = 'none';
    }
}

// Clear the drawing canvas
async function clearDrawing() {
    const ketcher = getKetcher();
    if (ketcher) {
        try {
            await ketcher.editor.clear();
            document.getElementById('generatedSmiles').style.display = 'none';
        } catch (error) {
            console.error('Error clearing drawing:', error);
        }
    }
}

// Display the SMILES string from the drawing
async function displayGeneratedSmiles() {
    const ketcher = getKetcher();
    if (ketcher) {
        try {
            const smiles = await ketcher.getSmiles();
            if (smiles && smiles.trim() !== '') {
                document.getElementById('smilesDisplay').textContent = smiles;
                document.getElementById('generatedSmiles').style.display = 'block';
            } else {
                alert('Please draw a molecule first');
            }
        } catch (error) {
            console.error('Error getting SMILES:', error);
            alert('Error generating SMILES from drawing');
        }
    } else {
        alert('Molecule editor is still loading. Please wait a moment and try again.');
    }
}

async function loadNewProblem() {
    try {
        // Get selected problem type
        const problemType = document.getElementById('topicSelect').value;
        const response = await fetch(`${API_BASE}/problem/new?problem_type=${problemType}`);
        const problem = await response.json();
        
        currentProblem = problem;
        await displayProblem(problem);
        
        // Reset UI
        problemSection.style.display = 'block';
        resultSection.style.display = 'none';
        answerInput.value = '';
        document.getElementById('validationPreview').style.display = 'none';
        
    } catch (error) {
        console.error('Error loading problem:', error);
        alert('Error loading problem. Please try again.');
    }
}

async function displayProblem(problem) {
    document.getElementById('questionText').textContent = problem.question;
    document.getElementById('reactantImage').src = problem.reactant_image;
    document.getElementById('reactantSmiles').textContent = `SMILES: ${problem.reactant_smiles}`;
    document.getElementById('reagents').textContent = problem.reagents;
    document.getElementById('conditions').textContent = problem.conditions;
    
    // Clear previous answer - wait for Ketcher to be ready and cleared
    const ketcher = getKetcher();
    if (ketcher) {
        try {
            await ketcher.editor.clear();
            console.log('Drawing cleared successfully');
        } catch (error) {
            console.error('Error clearing drawing:', error);
            // Try to reinitialize Ketcher by reloading the iframe
            const ketcherFrame = document.getElementById('ketcher-iframe');
            if (ketcherFrame) {
                const currentSrc = ketcherFrame.src;
                ketcherFrame.src = '';
                setTimeout(() => {
                    ketcherFrame.src = currentSrc;
                }, 100);
            }
        }
    }
    
    if (answerInput) {
        answerInput.value = '';
    }
    document.getElementById('validationPreview').style.display = 'none';
    document.getElementById('generatedSmiles').style.display = 'none';
}

async function validateSmiles() {
    const smiles = answerInput.value.trim();
    
    if (!smiles) {
        alert('Please enter a SMILES string');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/validate-molecule`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ smiles: smiles })
        });
        
        if (!response.ok) {
            alert('Invalid SMILES string!');
            return;
        }
        
        const data = await response.json();
        
        // Show preview
        const preview = document.getElementById('validationPreview');
        const previewImg = document.getElementById('previewImage');
        previewImg.src = data.image;
        preview.style.display = 'block';
        
    } catch (error) {
        console.error('Error validating SMILES:', error);
        alert('Error validating SMILES. Check your input.');
    }
}

async function submitAnswer() {
    let smiles = '';
    
    // Get SMILES from appropriate source
    if (currentInputMode === 'draw') {
        const ketcher = getKetcher();
        if (!ketcher) {
            // Wait a bit and try one more time
            await new Promise(resolve => setTimeout(resolve, 1000));
            const ketcherRetry = getKetcher();
            if (!ketcherRetry) {
                alert('Molecule editor is still loading. Please wait a few more seconds and try again.\n\nTip: The editor should show a toolbar with drawing tools when ready.');
                return;
            }
            try {
                smiles = await ketcherRetry.getSmiles();
            } catch (error) {
                console.error('Error getting SMILES from drawing:', error);
                alert('Error reading your drawing. Please make sure you have drawn a molecule.');
                return;
            }
        } else {
            try {
                smiles = await ketcher.getSmiles();
            } catch (error) {
                console.error('Error getting SMILES from drawing:', error);
                alert('Error reading your drawing. Please make sure you have drawn a molecule.');
                return;
            }
        }
    } else {
        smiles = answerInput.value.trim();
    }
    
    if (!smiles) {
        alert(currentInputMode === 'draw' 
            ? 'Please draw your answer molecule' 
            : 'Please enter your answer as a SMILES string');
        return;
    }
    
    if (!currentProblem) {
        alert('No active problem');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/problem/submit`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                problem_id: currentProblem.problem_id,
                student_answer_smiles: smiles
            })
        });
        
        if (!response.ok) {
            alert('Error submitting answer');
            return;
        }
        
        const result = await response.json();
        displayResult(result);
        
    } catch (error) {
        console.error('Error submitting answer:', error);
        alert('Error submitting answer. Please try again.');
    }
}

function displayResult(result) {
    problemSection.style.display = 'none';
    resultSection.style.display = 'block';
    
    const resultCard = document.getElementById('resultCard');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    
    // Set title and styling
    if (result.correct) {
        resultTitle.textContent = '✅ Correct!';
        resultCard.className = 'result-card correct';
    } else {
        resultTitle.textContent = '❌ Not Quite';
        resultCard.className = 'result-card incorrect';
    }
    
    resultMessage.textContent = result.message;
    
    // Show reaction scheme if there's a correct answer to display
    const reactionScheme = document.getElementById('reactionScheme');
    if (result.correct_answer_image && currentProblem) {
        document.getElementById('reactionReactantImg').src = currentProblem.reactant_image;
        document.getElementById('reactionProductImg').src = result.correct_answer_image;
        document.getElementById('reactionReagents').textContent = currentProblem.reagents;
        document.getElementById('reactionConditions').textContent = currentProblem.conditions;
        reactionScheme.style.display = 'block';
    } else {
        reactionScheme.style.display = 'none';
    }
    
    // Show molecule images
    document.getElementById('studentAnswerImg').src = result.student_answer_image;
    
    if (result.correct_answer_image) {
        document.getElementById('correctAnswerImg').src = result.correct_answer_image;
        document.querySelector('.comparison').style.display = 'flex';
    } else {
        document.querySelector('.comparison').style.display = 'none';
    }
    
    // Show explanation
    const explanationDiv = document.getElementById('explanation');
    if (result.explanation) {
        explanationDiv.innerHTML = `<h4>Explanation:</h4><p>${result.explanation}</p>`;
        explanationDiv.style.display = 'block';
    } else {
        explanationDiv.style.display = 'none';
    }
    
    // Display mechanism diagram using RDKit-generated structures
    if (currentProblem && typeof displayMechanismWithRDKit === 'function') {
        const problemType = currentProblem.problem_id.split('_')[0]; // Extract type from problem_id
        displayMechanismWithRDKit(problemType, 'mechanismDisplay', currentProblem.reactant_smiles);
    }
    
    // Show hints
    const hintsDiv = document.getElementById('hints');
    if (result.hints && result.hints.length > 0) {
        hintsDiv.innerHTML = '<h4>Hints:</h4><ul>' + 
            result.hints.map(hint => `<li>${hint}</li>`).join('') +
            '</ul>';
        hintsDiv.style.display = 'block';
    } else {
        hintsDiv.style.display = 'none';
    }
}

// Load initial problem on page load
// Uncomment if you want a problem loaded by default
// window.addEventListener('load', loadNewProblem);

