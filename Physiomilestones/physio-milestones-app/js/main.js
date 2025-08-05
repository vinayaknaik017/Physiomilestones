// --- DOM Element ---
const app = document.getElementById('app');

// --- MOCK DATA ---
// This data simulates what would come from a backend server.
const mockData = {
    parent: {
        name: "Parent User",
        child: {
            name: "Aarav Sharma",
            age: 6,
            avatarInitial: "A",
            progress: {
                weeklyScores: [65, 70, 72, 78, 85, 88],
            },
            exercises: [
                { id: 1, icon: 'ph-person-simple-run', title: 'Squat Jumps', description: 'Jump up and down, bending knees deeply.', status: 'Assigned' },
                { id: 2, icon: 'ph-circles-four', title: 'Arm Circles', description: 'Make large circles with arms, forward and backward.', status: 'Assigned' },
                { id: 3, icon: 'ph-person-simple-walk', title: 'Balance Beam Walk', description: 'Walk, heel-to-toe on a straight line.', status: 'Completed' }
            ],
            calendar: [
                { day: 2, status: 'completed' }, { day: 3, status: 'missed' }, { day: 4, status: 'completed' },
                { day: 5, status: 'completed' }, { day: 6, status: 'missed' }, { day: 9, status: 'completed' },
                { day: 13, status: 'completed' }, { day: 14, status: 'missed' }, { day: 15, status: 'completed' },
                { day: 16, status: 'completed' }, { day: 17, status: 'missed' }, { day: 18, status: 'completed' },
                { day: 19, status: 'completed' }, { day: 20, status: 'completed' }, { day: 21, status: 'completed' },
                { day: 22, status: 'completed' }, { day: 24, status: 'missed' }, { day: 25, status: 'completed' },
                { day: 28, status: 'completed' }
            ]
        }
    },
    doctor: {
        name: "Dr. Anya Sharma",
        patients: [
            { name: "Aarav Sharma", age: 6, progress: 85 },
            { name: "Priya Singh", age: 7, progress: 78 },
            { name: "Rahul Kumar", age: 5, progress: 62 },
        ]
    },
    childDetails: {
        name: "Aarav Sharma",
        age: 6,
        assignedDoctor: "Dr. Anya Sharma",
        overallProgress: 85,
        weakestArea: "Balance",
        performance: {
            labels: ['Squat Jumps', 'Arm Circles', 'Balance Beam'],
            accuracy: [82, 92, 70],
            stability: [75, 88, 65]
        },
        reports: [
            { title: 'Weekly Progress Report - Squat Jumps', date: '2025-07-20', summary: 'Aarav demonstrated good squat depth in 80% of reps. Needs improvement in maintaining consistent rhythm. Stability during landing was 75% effective.' },
            { title: 'Mid-Month Review - Arm Circles', date: '2025-07-13', summary: 'Excellent arm extension and circular motion. Achieved 92% accuracy. Maintain this consistency.' },
            { title: 'Initial Assessment - Balance Beam', date: '2025-07-06', summary: 'Balance beam walk showed initial instability (65% stability score). Recommend targeted balance exercises.' }
        ]
    }
};

// --- ROUTER & NAVIGATION ---
function navigate(view) {
    // Clear previous content and event listeners
    app.innerHTML = '';
    // A simple way to manage views. In a larger app, a more robust router would be used.
    switch (view) {
        case 'login':
            renderLoginView();
            break;
        case 'parentDashboard':
            renderParentDashboard();
            break;
        case 'doctorDashboard':
            renderDoctorDashboard();
            break;
        case 'childProgress':
            renderChildProgressView();
            break;
        case 'exercise':
            renderExerciseView();
            break;
        default:
            renderLoginView();
    }
}

// --- CHART RENDERING FUNCTIONS ---
function renderWeeklyProgressChart() {
    const ctx = document.getElementById('weeklyProgressChart')?.getContext('2d');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [{
                label: 'Overall Progress Score',
                data: mockData.parent.child.progress.weeklyScores,
                borderColor: '#f97316',
                backgroundColor: '#fff7ed',
                fill: true,
                tension: 0.4,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, max: 100, title: { display: true, text: 'Score (%)' } }
            },
            plugins: { legend: { position: 'top', align: 'end' } }
        }
    });
}

function renderPerformanceTrendsChart() {
    const ctx = document.getElementById('performanceTrendsChart')?.getContext('2d');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: mockData.childDetails.performance.labels,
            datasets: [
                {
                    label: 'Accuracy (%)',
                    data: mockData.childDetails.performance.accuracy,
                    backgroundColor: '#fbbf24', // Amber-400
                    borderRadius: 6
                },
                {
                    label: 'Stability (%)',
                    data: mockData.childDetails.performance.stability,
                    backgroundColor: '#9ca3af', // Gray-400
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, max: 100, title: { display: true, text: 'Percentage (%)' } }
            },
            plugins: { legend: { position: 'top', align: 'end' } }
        }
    });
}


// --- VIEW RENDERING FUNCTIONS ---

// 1. Login View
function renderLoginView() {
    app.innerHTML = `
        <div class="flex flex-col items-center justify-center min-h-[80vh]">
            <div class="card w-full max-w-md text-center p-8">
                <h1 class="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Welcome to PhysioMilestones</h1>
                <p class="text-gray-600 mb-8">Select your role to continue.</p>
                <div class="space-y-4">
                    <button onclick="navigate('parentDashboard')" class="btn btn-primary w-full">Login as Parent</button>
                    <button onclick="navigate('doctorDashboard')" class="btn btn-secondary w-full">Login as Doctor</button>
                </div>
            </div>
        </div>
    `;
}

// 2. Parent Dashboard View
function renderParentDashboard() {
    const { child } = mockData.parent;
    app.innerHTML = `
        <header class="flex justify-between items-center mb-8">
            <h1 class="text-3xl font-bold text-gray-800">Parent Dashboard</h1>
            <button onclick="navigate('login')" class="btn btn-subtle">Logout</button>
        </header>
        <p class="text-gray-600 mb-8">Welcome, Parent User! Here you can view your child's profile, assigned exercises, and track their progress.</p>
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <!-- Child Profile & Progress Chart -->
            <div class="lg:col-span-1 card flex flex-col">
                 <h2 class="text-xl font-bold text-gray-700 mb-4">Child Profile</h2>
                 <div class="flex items-center gap-4 mb-6">
                    <div class="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center text-white text-2xl font-bold">${child.avatarInitial}</div>
                    <div>
                        <p class="font-bold text-lg text-gray-800">${child.name}</p>
                        <p class="text-gray-500">Age: ${child.age} years</p>
                    </div>
                 </div>
                 <button class="btn btn-subtle w-full">Edit Profile</button>
            </div>
            <div class="lg:col-span-2 card">
                <h2 class="text-xl font-bold text-gray-700 mb-4">Weekly Progress Overview</h2>
                <p class="text-sm text-gray-500 mb-4">This chart shows your child's overall progress score over the last few weeks, indicating their motor skill development trends.</p>
                <div class="h-64"><canvas id="weeklyProgressChart"></canvas></div>
            </div>
        </div>

        <!-- Assigned Exercises -->
        <div class="card mb-8">
            <h2 class="text-xl font-bold text-gray-700 mb-2">Assigned Exercises</h2>
            <p class="text-sm text-gray-500 mb-6">Here are the exercises assigned for your child. Click "Start Exercise" to begin a gamified session.</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                ${child.exercises.map(ex => `
                    <div class="border border-gray-200 rounded-lg p-4 flex flex-col">
                        <i class="${ex.icon} text-3xl text-orange-500 mb-3"></i>
                        <h3 class="font-bold text-lg">${ex.title}</h3>
                        <p class="text-gray-500 text-sm mb-4 flex-grow">${ex.description}</p>
                        <p class="text-sm mb-4"><strong>Status:</strong> <span class="${ex.status === 'Completed' ? 'text-green-600' : 'text-blue-600'}">${ex.status}</span></p>
                        <button onclick="navigate('exercise')" class="btn ${ex.status === 'Completed' ? 'btn-subtle' : 'btn-primary'} w-full mt-auto" ${ex.status === 'Completed' ? 'disabled' : ''}>Start Exercise</button>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- Session Calendar -->
        <div class="card">
            <h2 class="text-xl font-bold text-gray-700 mb-2">Session Calendar</h2>
            <p class="text-sm text-gray-500 mb-6">Track completed and missed sessions for a clear overview of your child's engagement.</p>
            <div class="grid grid-cols-7 gap-2 text-center">
                ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => `<div class="font-bold text-sm text-gray-500">${day}</div>`).join('')}
                ${Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
                    const session = child.calendar.find(s => s.day === day);
                    let classes = 'w-10 h-10 flex items-center justify-center rounded-full';
                    if (session) {
                        classes += session.status === 'completed' ? ' bg-green-200 text-green-800' : ' bg-red-200 text-red-800';
                    } else {
                        classes += ' text-gray-700';
                    }
                    if (day === 28) {
                        classes += ' ring-2 ring-orange-400';
                    }
                    return `<div class="${classes}">${day}</div>`;
                }).join('')}
            </div>
        </div>
    `;
    // Render chart after the view is in the DOM
    renderWeeklyProgressChart();
}

// 3. Doctor Dashboard View
function renderDoctorDashboard() {
    const { doctor } = mockData;
    app.innerHTML = `
        <header class="flex flex-wrap justify-between items-center gap-4 mb-8">
            <h1 class="text-3xl font-bold text-gray-800">Doctor Dashboard</h1>
            <div class="flex gap-4">
                <button class="btn btn-primary">Upload Exercise Template</button>
                <button onclick="navigate('login')" class="btn btn-subtle">Logout</button>
            </div>
        </header>
        <p class="text-gray-600 mb-8">Welcome, ${doctor.name}! Here you can manage your patients and review their progress.</p>

        <div class="card">
            <h2 class="text-xl font-bold text-gray-700 mb-2">My Patients</h2>
            <p class="text-sm text-gray-500 mb-6">A comprehensive list of children assigned to you, with an overview of their overall progress.</p>
            <div class="overflow-x-auto">
                <table class="w-full text-left">
                    <thead>
                        <tr class="border-b border-gray-200">
                            <th class="p-4 text-sm font-semibold text-gray-500">CHILD NAME</th>
                            <th class="p-4 text-sm font-semibold text-gray-500">AGE</th>
                            <th class="p-4 text-sm font-semibold text-gray-500">OVERALL PROGRESS</th>
                            <th class="p-4 text-sm font-semibold text-gray-500 text-right">ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${doctor.patients.map(p => `
                            <tr class="border-b border-gray-100">
                                <td class="p-4 font-semibold text-gray-800">${p.name}</td>
                                <td class="p-4 text-gray-600">${p.age}</td>
                                <td class="p-4">
                                    <div class="flex items-center gap-2">
                                        <div class="w-full bg-gray-200 rounded-full h-2.5">
                                            <div class="bg-green-500 h-2.5 rounded-full" style="width: ${p.progress}%"></div>
                                        </div>
                                        <span class="text-sm font-medium text-gray-600">${p.progress}%</span>
                                    </div>
                                </td>
                                <td class="p-4 text-right">
                                    <button onclick="navigate('childProgress')" class="btn btn-primary">View Details</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// 4. Child Progress View (for Doctor)
function renderChildProgressView() {
    const { childDetails } = mockData;
    app.innerHTML = `
        <header class="flex justify-between items-center mb-6">
            <div>
                <h1 class="text-3xl font-bold text-gray-800">Child Progress: ${childDetails.name}</h1>
                <p class="text-gray-500 mt-1">Detailed insights into ${childDetails.name}'s motor development, performance trends, and AI-generated feedback.</p>
            </div>
            <button onclick="navigate('doctorDashboard')" class="btn btn-subtle">Back to Dashboard</button>
        </header>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <!-- Summary Card -->
            <div class="lg:col-span-1 card">
                <h2 class="text-xl font-bold text-gray-700 mb-4">Summary</h2>
                <div class="flex items-center gap-4 mb-6">
                    <div class="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center text-white text-2xl font-bold">A</div>
                    <div>
                        <p class="font-bold text-lg text-gray-800">Age: ${childDetails.age} years</p>
                        <p class="text-gray-500 text-sm">Assigned to: ${childDetails.assignedDoctor}</p>
                    </div>
                </div>
                <div class="space-y-2 text-sm">
                    <p><strong>Overall Progress:</strong> <span class="font-bold text-green-600">${childDetails.overallProgress}%</span></p>
                    <p><strong>Weakest Area:</strong> <span class="font-bold text-red-600">${childDetails.weakestArea}</span></p>
                </div>
            </div>
            <!-- Performance Trends Card -->
            <div class="lg:col-span-2 card">
                <h2 class="text-xl font-bold text-gray-700 mb-2">Performance Trends</h2>
                <p class="text-sm text-gray-500 mb-4">This chart visualizes performance metrics (e.g., accuracy, stability) over time for selected exercises, helping identify developmental patterns.</p>
                <p class="text-center font-semibold text-gray-600 mb-2">Aarav Sharma's Key Performance Metrics</p>
                <div class="h-64"><canvas id="performanceTrendsChart"></canvas></div>
            </div>
        </div>

        <!-- AI-Generated Reports -->
        <div class="card">
            <h2 class="text-xl font-bold text-gray-700 mb-2">AI-Generated Reports</h2>
            <p class="text-sm text-gray-500 mb-6">Automated reports provide concise summaries of performance, highlighting areas of strength and areas needing improvement based on AI analysis.</p>
            <div class="space-y-4">
                ${childDetails.reports.map(report => `
                    <div class="bg-gray-50 rounded-lg p-4">
                        <h3 class="font-bold text-gray-800">${report.title}</h3>
                        <p class="text-sm text-gray-500 mb-2">Date: ${report.date}</p>
                        <p class="text-gray-600 mb-4">${report.summary}</p>
                        <div class="flex gap-4">
                            <button class="btn btn-outline text-sm py-2 px-4">Download PDF</button>
                            <button class="btn btn-subtle text-sm py-2 px-4">Share</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    // Render chart after view is in DOM
    renderPerformanceTrendsChart();
}

// 5. Gamified Exercise View
function renderExerciseView() {
    app.innerHTML = `
        <header class="flex justify-between items-center mb-6">
            <div>
                <h1 class="text-3xl font-bold text-gray-800">Gamified Exercise: Squat Jumps</h1>
                <p class="text-gray-500 mt-1">Follow the instructions on screen. Your movements will be analyzed in real-time!</p>
            </div>
            <button id="endSessionBtn" class="btn bg-red-600 hover:bg-red-700 text-white">End Session</button>
        </header>

        <div class="card text-center p-8">
            <div id="feedbackMessage" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-2/3 bg-orange-400 text-white font-bold py-2 px-6 rounded-full shadow-lg text-lg hidden">Start Squat!</div>
            <div class="bg-gray-200 rounded-lg h-96 flex items-center justify-center relative">
                <p class="text-3xl text-gray-500 font-semibold">Simulated Webcam Feed</p>
                <!-- Stick Figure -->
                <div id="stickFigure" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden">
                    <div class="w-12 h-12 bg-red-500 rounded-full absolute -top-6 -left-6"></div>
                    <div id="torso" class="w-1 h-24 bg-green-500 absolute left-0 top-6 transition-all duration-500"></div>
                    <div id="leftLeg" class="w-1 h-24 bg-green-500 absolute -left-4 top-28 transition-all duration-500"></div>
                    <div id="rightLeg" class="w-1 h-24 bg-green-500 absolute left-4 top-28 transition-all duration-500"></div>
                </div>
            </div>
            <div class="flex justify-around mt-6">
                <div>
                    <p class="text-gray-500">Reps</p>
                    <p id="repsCount" class="text-4xl font-bold text-orange-500">0</p>
                </div>
                <div>
                    <p class="text-gray-500">Score</p>
                    <p id="scoreCount" class="text-4xl font-bold text-orange-500">0</p>
                </div>
            </div>
        </div>
        
        <!-- Modal for session end -->
        <div id="sessionEndModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center hidden">
            <div class="card text-center max-w-sm">
                <h2 class="text-2xl font-bold mb-2">Exercise ended!</h2>
                <p class="mb-2">Reps: <span id="finalReps" class="font-bold">3</span></p>
                <p class="mb-6">Score: <span id="finalScore" class="font-bold">300</span></p>
                <button id="okBtn" class="btn btn-primary w-full">OK</button>
            </div>
        </div>
    `;
    // Start the exercise simulation
    runExerciseSimulation();
}

// --- EXERCISE SIMULATION LOGIC ---
function runExerciseSimulation() {
    const feedbackEl = document.getElementById('feedbackMessage');
    const stickFigureEl = document.getElementById('stickFigure');
    const torsoEl = document.getElementById('torso');
    const leftLegEl = document.getElementById('leftLeg');
    const rightLegEl = document.getElementById('rightLeg');
    const repsEl = document.getElementById('repsCount');
    const scoreEl = document.getElementById('scoreCount');
    const endSessionBtn = document.getElementById('endSessionBtn');
    const modal = document.getElementById('sessionEndModal');
    const finalRepsEl = document.getElementById('finalReps');
    const finalScoreEl = document.getElementById('finalScore');
    const okBtn = document.getElementById('okBtn');

    let reps = 0;
    let score = 0;
    let simulationInterval;

    const showFeedback = (text) => {
        feedbackEl.textContent = text;
        feedbackEl.classList.remove('hidden');
    };

    const hideFeedback = () => {
        feedbackEl.classList.add('hidden');
    };

    const endSession = () => {
        clearInterval(simulationInterval);
        finalRepsEl.textContent = reps;
        finalScoreEl.textContent = score;
        modal.classList.remove('hidden');
    };

    // Event listeners for buttons
    endSessionBtn.addEventListener('click', endSession);
    okBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
        navigate('parentDashboard');
    });
    
    // Simulate the exercise flow
    setTimeout(() => {
        showFeedback('Start Squat!');
        stickFigureEl.classList.remove('hidden');
    }, 1000);

    setTimeout(() => {
        hideFeedback();
    }, 2500);

    // This interval simulates one rep every 5 seconds
    simulationInterval = setInterval(() => {
        reps++;
        score += 100;
        repsEl.textContent = reps;
        scoreEl.textContent = score;

        // Animate squat
        torsoEl.style.transform = 'translateY(40px)';
        leftLegEl.style.transform = 'translateY(-40px) rotate(-15deg)';
        rightLegEl.style.transform = 'translateY(-40px) rotate(15deg)';
        showFeedback('Keep it up!');

        setTimeout(() => {
            torsoEl.style.transform = 'translateY(0)';
            leftLegEl.style.transform = 'translateY(0) rotate(0deg)';
            rightLegEl.style.transform = 'translateY(0) rotate(0deg)';
            showFeedback(reps % 2 === 0 ? 'Excellent!' : 'Repeat!');
        }, 1000);
        
        if(reps >= 3) {
            setTimeout(endSession, 2000);
        }

    }, 4000);
}

// --- INITIAL LOAD ---
// Start the application on the login view
window.onload = () => {
    navigate('login');
};
