import { randomScrambleForEvent } from "cubing/scramble";

async function randomScramble() {
    try {
        const scramble = await randomScrambleForEvent("333");
        document.getElementById('scramble-display').textContent = scramble.toString();
    }
    catch(err)  {
        document.getElementById('scramble-display').textContent = 'Failed to load scramble. Check your connection.';
    }
}
document.addEventListener('DOMContentLoaded', randomScramble);
document.addEventListener('DOMContentLoaded', mean);

const btn = document.getElementById('new-scramble-btn');
btn.addEventListener('click', randomScramble);

let countdown;
document.getElementById('start-btn').addEventListener('click', () => {

    const now = new Date();
    const timer = document.getElementById('timer-display');

    let timeLeft = 15;
    spaceClickOnInspection(now);

    document.getElementById('scramble-section').classList.add('opacity-30', 'pointer-events-none');
    document.getElementById('stats-section').classList.add('opacity-30', 'pointer-events-none');

    document.getElementById('start-btn').disabled = true;
    document.getElementById('reset-btn').disabled = true;

    countdown = setInterval(() => {
        if(timeLeft <= -2) {
            clearInterval(countdown);
            timer.textContent = 'DNF';

            const didNotFinish = {
                scramble: document.getElementById('scramble-display').textContent,
                time: 'DNF',
                date: now
            };
            const existingDNF = JSON.parse(localStorage.getItem('times') || '[]');
            existingDNF.push(didNotFinish);
            localStorage.setItem('times', JSON.stringify(existingDNF));

            document.getElementById('scramble-section').classList.remove('opacity-30', 'pointer-events-none');
            document.getElementById('stats-section').classList.remove('opacity-30', 'pointer-events-none');

            document.getElementById('start-btn').disabled = false;
            document.getElementById('reset-btn').disabled = false;

            randomScramble();
        }
        else if(timeLeft <= 0 && timeLeft > -2) {
            timer.textContent = '+2';
            timeLeft--;
        }
        else {
            timer.textContent = timeLeft;
            timeLeft--;
        }
    }, 1000);
});

let isSolveComplete;

function spaceClickOnInspection(now) {
    document.addEventListener('keydown', (event) => {
        if(event.code == 'Space') {
            event.preventDefault();
            if(document.getElementById('timer-display').textContent === '+2') 
                startTimer(now, 2);
            else
                startTimer(now);
        }
    }, {once: true})
}

let timerInterval;
let elapsedTime = 0;
let isRunning = false;

function startTimer(now, penalty=0) {
    if(!isRunning) {
        isSolveComplete = false;
        isRunning = true;
        clearInterval(countdown);
        timerInterval = setInterval(() => {
            document.getElementById('timer-display').textContent = elapsedTime.toFixed(1);
            elapsedTime += 0.1;
        },100);

        document.addEventListener('keydown', (event) => {
            if(event.code == 'Space') {
                event.preventDefault();

                stopTimer(now, penalty);
            }
        }, {once: true})
    }
}

function stopTimer(now, penalty=0) {
    if(isRunning) {
        clearInterval(timerInterval);
        
        const raw = parseFloat(document.getElementById('timer-display').textContent);
        document.getElementById('timer-display').textContent = (raw + penalty).toFixed(1);

        isRunning = false;
        elapsedTime = 0;
        isSolveComplete = true;

        const newTime = {
            scramble: document.getElementById('scramble-display').textContent,
            time: document.getElementById('timer-display').textContent,
            date: now
        };
        const existing = JSON.parse(localStorage.getItem('times') || '[]');
        existing.push(newTime);
        localStorage.setItem('times', JSON.stringify(existing));

        document.getElementById('scramble-section').classList.remove('opacity-30', 'pointer-events-none');
        document.getElementById('stats-section').classList.remove('opacity-30', 'pointer-events-none');

        document.getElementById('start-btn').disabled = false;
        document.getElementById('reset-btn').disabled = false;

        mean();
        randomScramble();
    }
}

document.getElementById('reset-btn').addEventListener('click', () => {
    if(isSolveComplete) {
        const items = JSON.parse(localStorage.getItem('times') || '[]');

        if(items && items.length > 0) {
            items.pop();
            localStorage.setItem('times', JSON.stringify(items));
        }

        document.getElementById('timer-display').textContent = '0.0';
        isSolveComplete = false;

        mean(); 
    }
})

function mean() {
    const items = JSON.parse(localStorage.getItem('times') || '[]');
    const validItems = items.filter(item => item.time !== "DNF" && item.time !== undefined);

    function getAverage(count) {
        const targetItems = count ? validItems.slice(-count) : validItems;
        if(count && targetItems.length < count) return "-";
        if(targetItems.length === 0) return "-";

        const sum = targetItems.reduce((acc, item) => acc + parseFloat(item.time || 0), 0);
        return (sum / targetItems.length).toFixed(1);
    }

    document.getElementById('mean-value').textContent = getAverage();       
    document.getElementById('ao5-value').textContent = getAverage(5);    
    document.getElementById('ao12-value').textContent = getAverage(12);  
}

