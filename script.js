// State management
let currentPhase = 1;
let completedExercises = 0;
let independentScore = 0;
let answeredIndependent = new Set();
let independentAnswers = {};

// Phase navigation
function nextPhase() {
    if (currentPhase < 5) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        currentPhase++;
        document.getElementById(`phase${currentPhase}`).classList.add('active');
        updateProgress();
        updatePhaseDots();
        window.scrollTo(0, 0);
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        currentPhase--;
        document.getElementById(`phase${currentPhase}`).classList.add('active');
        updateProgress();
        updatePhaseDots();
        window.scrollTo(0, 0);
    }
}

function updateProgress() {
    const progress = ((currentPhase - 1) / 4) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${Math.round(progress)}%`;
}

function updatePhaseDots() {
    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index + 1 < currentPhase) {
            dot.classList.add('completed');
        } else if (index + 1 === currentPhase) {
            dot.classList.add('active');
        }
    });
}

// Exercise 1: Midpoint
function checkStep1Ex1(answer) {
    const resultEl = document.getElementById('ex1-result1');
    const buttons = document.querySelectorAll('#ex1-step1 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! (2+8)/2 = 10/2 = 5';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step1').classList.remove('active');
            document.getElementById('ex1-step2').classList.remove('hidden');
            document.getElementById('ex1-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Try again. Add 2+8, then divide by 2.';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep1Ex1S2(answer) {
    const resultEl = document.getElementById('ex1-result2');
    const buttons = document.querySelectorAll('#ex1-step2 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! (4+10)/2 = 14/2 = 7';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step2').classList.remove('active');
            document.getElementById('ex1-step3').classList.remove('hidden');
            document.getElementById('ex1-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Try again. Add 4+10, then divide by 2.';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep1Ex1S3(answer) {
    const resultEl = document.getElementById('ex1-result3');
    const buttons = document.querySelectorAll('#ex1-step3 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Midpoint M = (5, 7)';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step3').classList.remove('active');
            document.getElementById('ex1-step4').classList.remove('hidden');
            document.getElementById('ex1-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Remember: x = 5 and y = 7 from our calculations.';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 2: Circle Equation
function checkStep2Ex1(answer) {
    const resultEl = document.getElementById('ex2-result1');
    const buttons = document.querySelectorAll('#ex2-step1 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! (x-3)² + (y-(-2))² = 5² gives us (x-3)² + (y+2)² = 25';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step1').classList.remove('active');
            document.getElementById('ex2-step2').classList.remove('hidden');
            document.getElementById('ex2-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Remember: (x-h)² + (y-k)² = r². With k=-2, we get (y-(-2)) = (y+2)';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex2(answer) {
    const resultEl = document.getElementById('ex2-result2');
    const buttons = document.querySelectorAll('#ex2-step2 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 9 + 16 = 25';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step2').classList.remove('active');
            document.getElementById('ex2-step3').classList.remove('hidden');
            document.getElementById('ex2-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Calculate 3² + 4² = 9 + 16';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex3(answer) {
    const resultEl = document.getElementById('ex2-result3');
    const buttons = document.querySelectorAll('#ex2-step3 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 25 = 25 means the point is ON the circle!';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step3').classList.remove('active');
            document.getElementById('ex2-step4').classList.remove('hidden');
            document.getElementById('ex2-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'When the result equals r², the point is ON the circle.';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 3: Tangent Line
function checkStep3Ex1(answer) {
    const resultEl = document.getElementById('ex3-result1');
    const buttons = document.querySelectorAll('#ex3-step1 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Slope = rise/run = 4/3';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step1').classList.remove('active');
            document.getElementById('ex3-step2').classList.remove('hidden');
            document.getElementById('ex3-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Slope = (y₂-y₁)/(x₂-x₁) = (4-0)/(3-0) = 4/3';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex2(answer) {
    const resultEl = document.getElementById('ex3-result2');
    const buttons = document.querySelectorAll('#ex3-step2 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Negative reciprocal of 4/3 is -3/4';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step2').classList.remove('active');
            document.getElementById('ex3-step3').classList.remove('hidden');
            document.getElementById('ex3-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Flip the fraction and change the sign: 4/3 → -3/4';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex3(answer) {
    const resultEl = document.getElementById('ex3-result3');
    const buttons = document.querySelectorAll('#ex3-step3 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! (4/3) × (-3/4) = -12/12 = -1';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step3').classList.remove('active');
            document.getElementById('ex3-step4').classList.remove('hidden');
            document.getElementById('ex3-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Multiply: (4/3) × (-3/4) = -12/12 = -1';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 4: Parallel and Perpendicular
function checkStep4Ex1(answer) {
    const resultEl = document.getElementById('ex4-result1');
    const buttons = document.querySelectorAll('#ex4-step1 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Parallel lines have the SAME slope';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step1').classList.remove('active');
            document.getElementById('ex4-step2').classList.remove('hidden');
            document.getElementById('ex4-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Parallel lines have identical slopes!';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep4Ex2(answer) {
    const resultEl = document.getElementById('ex4-result2');
    const buttons = document.querySelectorAll('#ex4-step2 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Negative reciprocal of 2 is -1/2';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step2').classList.remove('active');
            document.getElementById('ex4-step3').classList.remove('hidden');
            document.getElementById('ex4-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '2 = 2/1, so negative reciprocal is -1/2';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep4Ex3(answer) {
    const resultEl = document.getElementById('ex4-result3');
    const buttons = document.querySelectorAll('#ex4-step3 .choice-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 2 × (-1/2) = -1 confirms perpendicular!';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step3').classList.remove('active');
            document.getElementById('ex4-step4').classList.remove('hidden');
            document.getElementById('ex4-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '2 × (-1/2) = -2/2 = -1';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Complete exercise and show next
function completeExercise(exerciseNum) {
    completedExercises++;

    if (exerciseNum < 4) {
        document.getElementById(`exercise${exerciseNum}`).style.display = 'none';
        document.getElementById(`exercise${exerciseNum + 1}`).style.display = 'block';
    } else {
        document.getElementById('phase3Next').disabled = false;
    }
}

// Correct answers for all 22 questions (aligned with FL Standard MA.912.GR.3.3)
const correctAnswers = {
    1: '(4, 3)',
    2: '(2, 3)',
    3: 'x² + y² = 25',
    4: 'Center (2, -3), radius 4',
    5: 'Yes, equals 25 (on circle)',
    6: '3',
    7: '-1/3',
    8: 'Perpendicular',
    9: 'B(5, 8)',
    10: '(x-1)² + (y+2)² = 9',
    11: '-4/3',
    12: 'Point is INSIDE the circle',
    13: 'Perpendicular',
    14: '(7, 2)',
    15: '7',
    16: '5/2',
    17: '(5, -7)',
    18: 'Point is OUTSIDE the circle',
    19: 'The perpendicular slope to the radius at P',
    20: 'Parallel',
    21: 'y - 4 = -3/4(x - 3)',
    22: 'y - 5 = -3/4(x - 5)'
};

const TOTAL_QUESTIONS = 22;

// Independent practice
function checkIndependent(questionNum, answer) {
    if (answeredIndependent.has(questionNum)) return;

    answeredIndependent.add(questionNum);
    const resultEl = document.getElementById(`ind${questionNum}-result`);
    const buttons = document.querySelectorAll(`.independent-problem:nth-child(${questionNum}) .choice-btn`);

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        independentScore++;
        resultEl.textContent = '✓ Correct!';
        resultEl.className = 'result-inline correct';
        independentAnswers[questionNum] = { correct: true };
    } else {
        resultEl.textContent = `✗ Correct: ${correctAnswers[questionNum]}`;
        resultEl.className = 'result-inline incorrect';
        independentAnswers[questionNum] = { correct: false };
    }

    document.getElementById('independentScore').textContent = independentScore;

    if (answeredIndependent.size === TOTAL_QUESTIONS) {
        document.getElementById('finalScore').style.display = 'block';
        document.getElementById('finalScoreNumber').textContent = `${independentScore}/${TOTAL_QUESTIONS}`;
        document.getElementById('phase4Next').disabled = false;
        updateFinalResults();
    }
}

// Update final results in Phase 5
function updateFinalResults() {
    document.getElementById('finalIndScore').textContent = `${independentScore}/${TOTAL_QUESTIONS}`;
    const overallScore = 4 + independentScore;
    document.getElementById('overallScore').textContent = `${overallScore}/${4 + TOTAL_QUESTIONS}`;
}

// Note: TOTAL_QUESTIONS = 22, so overall = 4 + 22 = 26

// Print functions
function printWorksheet() {
    window.print();
}

function printResults() {
    window.print();
}

// Restart lesson
function restartLesson() {
    currentPhase = 1;
    completedExercises = 0;
    independentScore = 0;
    answeredIndependent = new Set();
    independentAnswers = {};

    document.querySelectorAll('.content-card').forEach(card => card.classList.remove('active'));
    document.getElementById('phase1').classList.add('active');

    // Reset guided practice
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`exercise${i}`).style.display = i === 1 ? 'block' : 'none';

        for (let j = 1; j <= 4; j++) {
            const stepEl = document.getElementById(`ex${i}-step${j}`);
            if (stepEl) {
                if (j === 1) {
                    stepEl.classList.add('visible', 'active');
                    stepEl.classList.remove('hidden');
                } else {
                    stepEl.classList.remove('visible', 'active');
                    stepEl.classList.add('hidden');
                }
            }

            const resultEl = document.getElementById(`ex${i}-result${j}`);
            if (resultEl) {
                resultEl.textContent = '';
                resultEl.className = 'result-badge';
            }
        }

        const buttons = document.querySelectorAll(`#exercise${i} .choice-btn`);
        buttons.forEach(btn => btn.disabled = false);
    }

    document.getElementById('phase3Next').disabled = true;

    // Reset independent practice
    document.getElementById('independentScore').textContent = '0';
    document.querySelectorAll('.independent-problem .choice-btn').forEach(btn => btn.disabled = false);
    for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
        const resultEl = document.getElementById(`ind${i}-result`);
        if (resultEl) {
            resultEl.textContent = '';
            resultEl.className = 'result-inline';
        }
    }
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase4Next').disabled = true;

    updateProgress();
    updatePhaseDots();
    window.scrollTo(0, 0);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    updatePhaseDots();

    // Add click handlers to phase dots
    document.querySelectorAll('.phase-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const phase = parseInt(this.getAttribute('data-phase'));
            if (phase <= currentPhase || this.classList.contains('completed')) {
                document.getElementById(`phase${currentPhase}`).classList.remove('active');
                currentPhase = phase;
                document.getElementById(`phase${currentPhase}`).classList.add('active');
                updateProgress();
                updatePhaseDots();
                window.scrollTo(0, 0);
            }
        });
    });
});
