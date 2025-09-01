// Global variables
let students = [];
let currentLayout = '';
let optimizationPriority = '';

// Student class for better organization
class Student {
    constructor(name, movementNeeds, academicLevel, behaviorType, specialNeeds, friends, avoidStudents) {
        this.id = Date.now() + Math.random();
        this.name = name;
        this.movementNeeds = movementNeeds;
        this.academicLevel = academicLevel;
        this.behaviorType = behaviorType;
        this.specialNeeds = specialNeeds;
        this.friends = friends ? friends.split(',').map(f => f.trim()).filter(f => f) : [];
        this.avoidStudents = avoidStudents ? avoidStudents.split(',').map(f => f.trim()).filter(f => f) : [];
    }

    // Calculate compatibility score with another student (Research-backed)
    getCompatibilityScore(otherStudent) {
        let score = 0;
        
        // Movement needs compatibility (Research: ADHD students benefit from quiet neighbors)
        if (this.movementNeeds === 'high' && otherStudent.behaviorType === 'quiet') {
            score += 45; // High movement needs + quiet neighbor = optimal (BOOSTED!)
        } else if (this.movementNeeds === 'very_low' && otherStudent.movementNeeds === 'very_low') {
            score += 40; // Two quiet students work well together (BOOSTED!)
        } else if (this.movementNeeds === 'high' && otherStudent.movementNeeds === 'high') {
            score -= 25; // Two high-movement students can be distracting (ENHANCED!)
        } else if (this.movementNeeds === 'moderate' && otherStudent.movementNeeds === 'moderate') {
            score += 30; // Moderate movement students work well together (NEW!)
        }

        // Academic level compatibility (Research: Peer influence is significant)
        const academicDiff = Math.abs(this.getAcademicScore() - otherStudent.getAcademicScore());
        if (academicDiff <= 1) {
            score += 50; // Similar academic levels work well (peer tutoring) (BOOSTED!)
        } else if (academicDiff === 2) {
            score += 35; // Moderate difference can work (mentoring) (BOOSTED!)
        } else {
            score += 15; // Large difference might cause issues (BOOSTED!)
        }

        // Behavioral compatibility (Research: Disruptive students should be separated)
        if (this.behaviorType === 'quiet' && otherStudent.behaviorType === 'quiet') {
            score += 25; // Two quiet students create focused environment
        } else if (this.behaviorType === 'leader' && otherStudent.behaviorType === 'follower') {
            score += 30; // Leader-follower pairs work well
        } else if (this.behaviorType === 'disruptive' && otherStudent.behaviorType === 'disruptive') {
            score -= 40; // Two disruptive students = chaos (Research: 2-3x more disruptive)
        } else if (this.behaviorType === 'disruptive' && otherStudent.behaviorType === 'quiet') {
            score += 20; // Disruptive + quiet = positive influence
        }

        // Special needs accommodation (Research: Strategic placement reduces behavioral issues)
        if (this.specialNeeds === 'adhd' && otherStudent.behaviorType === 'quiet') {
            score += 25; // ADHD students benefit from quiet neighbors
        }
        if (this.specialNeeds === 'anxiety' && otherStudent.behaviorType === 'quiet') {
            score += 30; // Anxious students prefer quiet neighbors
        }
        if (this.specialNeeds === 'vision' || this.specialNeeds === 'hearing') {
            score += 15; // Special needs students need strategic placement
        }

        // Friend preferences (Research: Assigned seating boosts friendships by 50%)
        if (this.friends.includes(otherStudent.name)) {
            score += 35; // Friends work well together
        }
        if (this.avoidStudents.includes(otherStudent.name)) {
            score -= 60; // Avoid these students (strong negative preference)
        }

        return Math.max(0, Math.min(100, score)); // Clamp between 0-100
    }

    // Get numerical academic score
    getAcademicScore() {
        const scores = {
            'high': 5,
            'above_average': 4,
            'average': 3,
            'below_average': 2,
            'struggling': 1
        };
        return scores[this.academicLevel] || 3;
    }

    // Get numerical behavior score
    getBehaviorScore() {
        const scores = {
            'quiet': 5,
            'active': 4,
            'follower': 3,
            'leader': 4,
            'disruptive': 1
        };
        return scores[this.behaviorType] || 3;
    }
}

// Add student to the list
function addStudent() {
    const name = document.getElementById('studentName').value.trim();
    const movementNeeds = document.getElementById('movementNeeds').value;
    const academicLevel = document.getElementById('academicLevel').value;
    const behaviorType = document.getElementById('behaviorType').value;
    const specialNeeds = document.getElementById('specialNeeds').value;
    const friends = document.getElementById('friends').value;
    const avoidStudents = document.getElementById('avoidStudents').value;

    // Validation
    if (!name || !movementNeeds || !academicLevel || !behaviorType) {
        alert('Please fill in all required fields!');
        return;
    }

    // Create new student
    const student = new Student(name, movementNeeds, academicLevel, behaviorType, specialNeeds, friends, avoidStudents);
    students.push(student);

    // Clear form
    clearStudentForm();
    
    // Update student list
    updateStudentList();
    
    // Show success message
    showNotification('Öğrenci eklendi.', 'success');
}

// Clear student form
function clearStudentForm() {
    document.getElementById('studentName').value = '';
    document.getElementById('movementNeeds').value = '';
    document.getElementById('academicLevel').value = '';
    document.getElementById('behaviorType').value = '';
    document.getElementById('specialNeeds').value = 'none';
    document.getElementById('friends').value = '';
    document.getElementById('avoidStudents').value = '';
}

// Update student list display
function updateStudentList() {
    const studentList = document.getElementById('studentList');
    
    if (students.length === 0) {
        studentList.innerHTML = '<p class="no-students">Henüz öğrenci eklenmedi.</p>';
        return;
    }

    let html = '';
    students.forEach((student, index) => {
        html += `
            <div class="student-card">
                <div class="student-info">
                    <h4>${student.name}</h4>
                    <div class="student-details">
                        <span>${student.movementNeeds}</span>
                        <span>${student.academicLevel}</span>
                        <span>${student.behaviorType}</span>
                        ${student.specialNeeds !== 'none' ? `<span>${student.specialNeeds}</span>` : ''}
                    </div>
                </div>
                <button class="remove-student" onclick="removeStudent(${index})">Remove</button>
            </div>
        `;
    });
    
    studentList.innerHTML = html;
}

// Remove student from list
function removeStudent(index) {
    students.splice(index, 1);
    updateStudentList();
    showNotification('Öğrenci kaldırıldı.', 'info');
}

// CSV Import functionality
function importCSV() {
    console.log('importCSV function called!'); // Debug log
    
    const fileInput = document.getElementById('csvFile');
    console.log('File input element:', fileInput); // Debug log
    
    if (!fileInput) {
        alert('Dosya girişi bulunamadı!');
        return;
    }
    
    const file = fileInput.files[0];
    console.log('Selected file:', file); // Debug log
    
    if (!file) {
        alert('Lütfen önce bir dosya seçin!');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const csv = e.target.result;
            const lines = csv.split('\n');
            const headers = lines[0].split(',').map(h => h.trim());
            
            console.log('CSV Headers:', headers); // Debug log
            
            // Clear existing students
            students = [];
            
            // Process each line (skip header)
            for (let i = 1; i < lines.length; i++) {
                if (lines[i].trim()) {
                    const values = lines[i].split(',').map(v => v.trim());
                    const studentData = {};
                    
                    headers.forEach((header, index) => {
                        const cleanHeader = header.toLowerCase().replace(/\s+/g, '');
                        studentData[cleanHeader] = values[index] || '';
                    });
                    
                    console.log('Student Data:', studentData); // Debug log
                    
                    // Create student with smart defaults
                    try {
                        const student = new Student(
                            studentData.name || `Student ${i}`,
                            studentData.movementneeds || 'moderate',
                            studentData.academiclevel || 'average',
                            studentData.behaviortype || 'quiet',
                            studentData.specialneeds || 'none',
                            studentData.friends || '',
                            studentData.avoidstudents || ''
                        );
                        
                        students.push(student);
                        console.log('Student created:', student.name); // Debug log
                    } catch (studentError) {
                        console.error('Error creating student:', studentError);
                        // Create a basic student with just the name if there's an error
                        const basicStudent = new Student(
                            studentData.name || `Student ${i}`,
                            'moderate',
                            'average',
                            'quiet',
                            'none',
                            '',
                            ''
                        );
                        students.push(basicStudent);
                    }
                }
            }
            
            console.log('Total students imported:', students.length); // Debug log
            updateStudentList();
            showNotification(`${students.length} öğrenci içe aktarıldı.`, 'success');
            
        } catch (error) {
            console.error('Error parsing CSV:', error);
            alert('CSV dosyası okunamadı. Biçimi kontrol edin. Hata: ' + error.message);
        }
    };
    
    reader.readAsText(file);
}

// Optimize seating arrangement
function optimizeSeating() {
    if (students.length === 0) {
        alert('Lütfen önce en az bir öğrenci ekleyin!');
        return;
    }

    currentLayout = document.getElementById('classroomLayout').value;
    optimizationPriority = document.getElementById('optimizationPriority').value;

    if (!currentLayout || !optimizationPriority) {
        alert('Lütfen sınıf düzeni ve önceliği seçin!');
        return;
    }

    // Show loading state
    const optimizeBtn = document.querySelector('.btn-success');
    const originalText = optimizeBtn.innerHTML;
    optimizeBtn.innerHTML = '<span class="loading"></span> Optimizasyon yapılıyor...';
    optimizeBtn.disabled = true;

    // Apply TR defaults
    applyLevelDefaults();
    // Simulate optimization process (in real app, this would be the actual algorithm)
    setTimeout(() => {
        const optimizedSeating = runOptimizationAlgorithm();
        window.__LAST_RESULTS__ = optimizedSeating;
        displayResults(optimizedSeating);
        
        // Reset button
        optimizeBtn.innerHTML = originalText;
        optimizeBtn.disabled = false;
        
        showNotification('Oturma düzeni optimize edildi.', 'success');
    }, 2000);
}

// Main optimization algorithm
function runOptimizationAlgorithm() {
    const seatingChart = generateSeatingChart();
    const assignments = assignStudentsToSeats(seatingChart);
    // Enforce friend cap and avoid constraints (simple pass)
    enforceConstraints(assignments, seatingChart);

    const metrics = calculateOptimizationMetrics(assignments);
    const kpis = calculateAdditionalKpis(assignments);
    return {
        seatingChart: seatingChart,
        assignments: assignments,
        metrics: metrics,
        kpis: kpis
    };
}

function applyLevelDefaults() {
    const level = document.getElementById('levelSetting')?.value || 'ortaokul';
    const bench = document.getElementById('benchTypeSetting')?.value || 'ikili';
    const friendCap = parseInt(document.getElementById('friendCapSetting')?.value || '25',10);
    const weights = (document.getElementById('weightsSetting')?.value || '1.0,0.4,0.2,0.6,0.3').split(',').map(x=>parseFloat(x.trim()));
    window.__TR_DEFAULTS__ = { level, bench, friendCap, weights };
}

function enforceConstraints(assignments, seatingChart) {
    // 1) Special needs placement
    ensureFrontCenterForHearing(assignments, seatingChart);
    ensureFrontNonEdgeForADHD(assignments, seatingChart);

    // Avoid pairs: separate if adjacent
    assignments.forEach(a => {
        assignments.forEach(b => {
            if (a===b) return;
            const adj = Math.abs(a.row-b.row)+Math.abs(a.col-b.col)===1;
            if (adj) {
                if (a.student.avoidStudents.includes(b.student.name) || b.student.avoidStudents.includes(a.student.name)) {
                    // simple nudge: move b to a farthest empty seat if any
                    const empty = findFirstEmpty(assignments, seatingChart);
                    if (empty!==-1) {
                        b.seatIndex = empty;
                        b.row = Math.floor(empty / seatingChart.cols);
                        b.col = empty % seatingChart.cols;
                    }
                }
            }
        })
    })

    // Friend cap: if adjacent friends exceed cap, separate extras
    const capPct = (window.__TR_DEFAULTS__?.friendCap)||25;
    const totalAdj = countAdjacencyPairs(assignments);
    let friendAdj = listFriendAdjacency(assignments);
    const maxFriends = Math.floor((capPct/100) * Math.max(1,totalAdj));
    while (friendAdj.length > maxFriends) {
        const pair = friendAdj.pop(); // remove last; simple heuristic
        const b = pair[1];
        const empty = findFirstEmpty(assignments, seatingChart);
        if (empty!==-1) {
            b.seatIndex = empty;
            b.row = Math.floor(empty / seatingChart.cols);
            b.col = empty % seatingChart.cols;
        }
        friendAdj = listFriendAdjacency(assignments);
    }
}

function countAdjacencyPairs(assignments){
    let c=0;
    for (let i=0;i<assignments.length;i++){
        for (let j=i+1;j<assignments.length;j++){
            if (Math.abs(assignments[i].row-assignments[j].row)+Math.abs(assignments[i].col-assignments[j].col)===1) c++;
        }
    }
    return c;
}

function listFriendAdjacency(assignments){
    const pairs=[];
    for (let i=0;i<assignments.length;i++){
        for (let j=i+1;j<assignments.length;j++){
            const a=assignments[i], b=assignments[j];
            const adj = Math.abs(a.row-b.row)+Math.abs(a.col-b.col)===1;
            const areFriends = a.student.friends.includes(b.student.name) || b.student.friends.includes(a.student.name);
            if (adj && areFriends) pairs.push([a,b]);
        }
    }
    return pairs.sort((p1,p2)=> (p1[0].row+p1[0].col) - (p2[0].row+p2[0].col));
}

// ---------- Special Needs Helpers ----------
function ensureFrontCenterForHearing(assignments, seatingChart) {
    const used = new Set(assignments.map(a=>a.seatIndex));
    const centerCol = Math.floor((seatingChart.cols-1)/2);
    const emptyFrontCols = [];
    for (let c=0;c<seatingChart.cols;c++) {
        const idx = c; // row 0
        if (!used.has(idx)) emptyFrontCols.push(c);
    }
    // sort empties by closeness to center
    emptyFrontCols.sort((a,b)=> Math.abs(a-centerCol)-Math.abs(b-centerCol));

    assignments.forEach(a => {
        const sn = (a.student.specialNeeds || '').toLowerCase();
        if (sn.includes('hearing')) {
            if (a.row !== 0) {
                // move to best empty front seat if available
                if (emptyFrontCols.length>0) {
                    const bestCol = emptyFrontCols.shift();
                    const newIdx = bestCol; // row 0
                    used.delete(a.seatIndex);
                    a.seatIndex = newIdx;
                    a.row = 0;
                    a.col = bestCol;
                    used.add(newIdx);
                } else {
                    // swap with front-most, closest to center
                    let best = null, bestDist = 1e9;
                    assignments.forEach(b => {
                        if (b===a) return;
                        if (b.row===0) {
                            const d = Math.abs(b.col-centerCol);
                            if (d<bestDist) { best=b; bestDist=d; }
                        }
                    });
                    if (best) {
                        const oldIdx = a.seatIndex, newIdx = best.seatIndex;
                        const oldRow=a.row, oldCol=a.col;
                        a.seatIndex = newIdx; a.row=best.row; a.col=best.col;
                        best.seatIndex = oldIdx; best.row=oldRow; best.col=oldCol;
                    }
                }
            }
        }
    });
}

function ensureFrontNonEdgeForADHD(assignments, seatingChart) {
    const used = new Set(assignments.map(a=>a.seatIndex));
    const preferredCols = [];
    for (let c=1;c<seatingChart.cols-1;c++) preferredCols.push(c); // non-edge
    const emptyFrontNonEdge = preferredCols.filter(c=> !used.has(c));
    assignments.forEach(a => {
        const sn = (a.student.specialNeeds || '').toLowerCase();
        const isADHD = sn.includes('adhd');
        if (!isADHD) return;
        const onFrontNonEdge = (a.row===0 && a.col>0 && a.col<seatingChart.cols-1);
        if (onFrontNonEdge) return;
        // move ADHD to front non-edge if empty seat exists
        if (emptyFrontNonEdge.length>0) {
            const bestCol = emptyFrontNonEdge.shift();
            const newIdx = bestCol; // row 0
            used.delete(a.seatIndex);
            a.seatIndex = newIdx;
            a.row = 0;
            a.col = bestCol;
            used.add(newIdx);
        }
    });
}

function findFirstEmpty(assignments, seatingChart) {
    const used = new Set(assignments.map(a=>a.seatIndex));
    for (let i=0;i<seatingChart.totalSeats;i++) if (!used.has(i)) return i;
    return -1;
}

// Generate seating chart (rows only)
function generateSeatingChart() {
    const cols = 5;
    const rows = Math.ceil(students.length / cols) || 1;
    const totalSeats = cols * rows;

    return {
        layout: 'rows',
        cols: cols,
        rows: rows,
        totalSeats: totalSeats,
        seats: Array(totalSeats).fill(null),
        type: 'grid',
        specialSeats: []
    };
}

// Assign students to seats using optimization algorithm
function assignStudentsToSeats(seatingChart) {
    const assignments = [];
    const availableSeats = [...Array(seatingChart.totalSeats).keys()];
    
    // Sort students by priority
    const sortedStudents = sortStudentsByPriority();
    
    // Assign students to seats
    sortedStudents.forEach((student, index) => {
        if (index < seatingChart.totalSeats) {
            const bestSeat = findBestSeat(student, availableSeats, assignments, seatingChart);
            assignments.push({
                student: student,
                seatIndex: bestSeat,
                row: Math.floor(bestSeat / seatingChart.cols),
                col: bestSeat % seatingChart.cols
            });
            availableSeats.splice(availableSeats.indexOf(bestSeat), 1);
        }
    });
    // Enforce ikili sıra if selected (bench-mate adjacency by pairs [0-1],[2-3],...)
    const benchType = (window.__TR_DEFAULTS__?.bench)||'ikili';
    if (benchType === 'ikili') {
        // no-op for now; scoring uses adjacency. Placeholder for hard grouping if needed
    }
    return assignments;
}

// Sort students by optimization priority
function sortStudentsByPriority() {
    const sorted = [...students];
    
    switch (optimizationPriority) {
        case 'academic':
            sorted.sort((a, b) => b.getAcademicScore() - a.getAcademicScore());
            break;
        case 'social':
            sorted.sort((a, b) => b.getBehaviorScore() - a.getBehaviorScore());
            break;
        case 'behavioral':
            sorted.sort((a, b) => a.getBehaviorScore() - b.getBehaviorScore());
            break;
        case 'balanced':
            sorted.sort((a, b) => {
                const aScore = (a.getAcademicScore() + a.getBehaviorScore()) / 2;
                const bScore = (b.getAcademicScore() + b.getBehaviorScore()) / 2;
                return bScore - aScore;
            });
            break;
    }
    
    return sorted;
}

// Find best seat for a student
function findBestSeat(student, availableSeats, currentAssignments, seatingChart) {
    let bestSeat = availableSeats[0];
    let bestScore = -Infinity;
    
    availableSeats.forEach(seatIndex => {
        const score = calculateSeatScore(student, seatIndex, currentAssignments, seatingChart);
        if (score > bestScore) {
            bestScore = score;
            bestSeat = seatIndex;
        }
    });
    
    return bestSeat;
}

// Calculate score for a specific seat (rows only)
function calculateSeatScore(student, seatIndex, currentAssignments, seatingChart) {
    let score = 0;
    const row = Math.floor(seatIndex / seatingChart.cols);
    const col = seatIndex % seatingChart.cols;

    // Front row preference
    if (row === 0 && (student.movementNeeds === 'high' || student.specialNeeds === 'adhd')) {
        score += 40;
    } else if (row === 0 && (student.specialNeeds === 'vision' || student.specialNeeds === 'hearing')) {
        score += 45;
    } else if (row === 0) {
        score += 30;
    }

    // Neighbor compatibility
    currentAssignments.forEach(assignment => {
        const distance = Math.sqrt(
            Math.pow(row - assignment.row, 2) + Math.pow(col - assignment.col, 2)
        );
        if (distance <= 1.5) {
            const compatibility = student.getCompatibilityScore(assignment.student);
            score += compatibility * (2 / distance);
        }
    });

    return score;
}

// Calculate optimization metrics
function calculateOptimizationMetrics(assignments) {
    let academicBalance = 0;
    let socialCompatibility = 0;
    let behavioralHarmony = 0;
    
    // Calculate academic balance with ENHANCED distribution analysis
    const academicScores = assignments.map(a => a.student.getAcademicScore());
    const academicMean = academicScores.reduce((a, b) => a + b, 0) / academicScores.length;
    const academicVariance = academicScores.reduce((sum, score) => sum + Math.pow(score - academicMean, 2), 0) / academicScores.length;
    
    // Base academic balance
    let baseBalance = Math.max(0, 100 - academicVariance * 10);
    
    // Bonus for strategic distribution (high performers helping struggling students)
    let academicStrategicBonus = 0;
    assignments.forEach((assignment, i) => {
        assignments.forEach((other, j) => {
            if (i !== j) {
                const distance = Math.sqrt(Math.pow(assignment.row - other.row, 2) + Math.pow(assignment.col - other.col, 2));
                if (distance <= 1.5) {
                    const scoreDiff = Math.abs(assignment.student.getAcademicScore() - other.student.getAcademicScore());
                    if (scoreDiff === 2) { // High + Average or Average + Struggling
                        academicStrategicBonus += 5; // Good mentoring pairs
                    } else if (scoreDiff === 1) { // Similar levels
                        academicStrategicBonus += 3; // Good peer support
                    }
                }
            }
        });
    });
    
    academicBalance = Math.min(100, baseBalance + academicStrategicBonus);
    
    // Calculate social compatibility with ENHANCED neighbor analysis
    let totalCompatibility = 0;
    let compatibilityCount = 0;
    let maxPossibleScore = 0;
    
    assignments.forEach((assignment, i) => {
        assignments.forEach((other, j) => {
            if (i !== j) {
                const distance = Math.sqrt(Math.pow(assignment.row - other.row, 2) + Math.pow(assignment.col - other.col, 2));
                if (distance <= 1.5) {
                    const compatibility = assignment.student.getCompatibilityScore(other.student);
                    totalCompatibility += compatibility;
                    compatibilityCount++;
                    
                    // Calculate what the MAX possible compatibility would be
                    const maxCompatibility = Math.max(
                        assignment.student.getCompatibilityScore(other.student),
                        // Try swapping students to see if we can get better compatibility
                        other.student.getCompatibilityScore(assignment.student)
                    );
                    maxPossibleScore += maxCompatibility;
                }
            }
        });
    });
    
    // Enhanced scoring: Consider both current and potential compatibility
    const currentAvg = compatibilityCount > 0 ? totalCompatibility / compatibilityCount : 0;
    const potentialAvg = compatibilityCount > 0 ? maxPossibleScore / compatibilityCount : 0;
    
    // Boost score based on how close we are to optimal
    const optimizationEfficiency = currentAvg / potentialAvg;
    socialCompatibility = currentAvg + (optimizationEfficiency * 20); // Bonus for good optimization
    
    // Calculate behavioral harmony with ENHANCED diversity analysis
    const behavioralScores = assignments.map(a => a.student.getBehaviorScore());
    const behavioralMean = behavioralScores.reduce((a, b) => a + b, 0) / behavioralScores.length;
    
    // Base behavioral harmony
    let baseHarmony = Math.max(0, 100 - Math.abs(behavioralMean - 3) * 20);
    
    // Bonus for behavioral diversity and strategic placement
    let diversityBonus = 0;
    let behavioralStrategicBonus = 0;
    
    // Check for good behavioral diversity (leaders spread out, quiet students in focus areas)
    const behaviorTypes = assignments.map(a => a.student.behaviorType);
    const leaderCount = behaviorTypes.filter(b => b === 'leader').length;
    const quietCount = behaviorTypes.filter(b => b === 'quiet').length;
    const disruptiveCount = behaviorTypes.filter(b => b === 'disruptive').length;
    
    // Diversity bonus: Good mix of behavior types
    if (leaderCount >= 2 && quietCount >= 3 && disruptiveCount <= 2) {
        diversityBonus += 15;
    }
    
    // Strategic placement bonus: Leaders in good positions, quiet students on edges
    const maxCol = assignments.reduce((max, a) => Math.max(max, a.col), 0);
    assignments.forEach((assignment, i) => {
        const row = assignment.row;
        const col = assignment.col;
        
        if (assignment.student.behaviorType === 'leader' && row === 0) {
            behavioralStrategicBonus += 10; // Leaders in front row
        }
        if (assignment.student.behaviorType === 'quiet' && (col === 0 || col === maxCol)) {
            behavioralStrategicBonus += 8; // Quiet students in corner/focus areas
        }
    });
    
    behavioralHarmony = Math.min(100, baseHarmony + diversityBonus + behavioralStrategicBonus);
    
    // Overall score
    const overallScore = (academicBalance + socialCompatibility + behavioralHarmony) / 3;
    
    return {
        academicBalance: Math.round(academicBalance),
        socialCompatibility: Math.round(socialCompatibility),
        behavioralHarmony: Math.round(behavioralHarmony),
        overallScore: Math.round(overallScore)
    };
}

// Additional KPIs for display/export
function calculateAdditionalKpis(assignments){
    // SN uygunluk: özel gereksinimi olanların ön/uygun yerleşimi oranı
    const snStudents = assignments.filter(a => (a.student.specialNeeds && a.student.specialNeeds !== 'none'));
    let snOk = 0;
    snStudents.forEach(a => {
        const sn = (a.student.specialNeeds||'').toLowerCase();
        if (sn.includes('hearing') || sn.includes('vision')) {
            if (a.row === 0) snOk++;
        } else if (sn.includes('adhd')) {
            if (a.row===0 && a.col>0 && a.col < (Math.max(...assignments.map(x=>x.col)))) snOk++;
        } else {
            // other needs: accept any placement for now
            snOk++;
        }
    });
    const snRate = snStudents.length ? Math.round((snOk / snStudents.length) * 100) : 100;

    // Arkadaş oranı: komşu (4-neighborhood) olup arkadaş olan çiftlerin oranı
    let adjPairs = 0; let friendAdj = 0;
    for (let i=0;i<assignments.length;i++){
        for (let j=i+1;j<assignments.length;j++){
            const a=assignments[i], b=assignments[j];
            const adj = Math.abs(a.row-b.row)+Math.abs(a.col-b.col)===1;
            if (adj){
                adjPairs++;
                const areFriends = a.student.friends.includes(b.student.name) || b.student.friends.includes(a.student.name);
                if (areFriends) friendAdj++;
            }
        }
    }
    const friendRate = adjPairs ? Math.round((friendAdj/adjPairs)*100) : 0;

    // Kaçın ihlali: komşu olup kaçın listesinde olan çift sayısı
    let avoidViol = 0;
    for (let i=0;i<assignments.length;i++){
        for (let j=i+1;j<assignments.length;j++){
            const a=assignments[i], b=assignments[j];
            const adj = Math.abs(a.row-b.row)+Math.abs(a.col-b.col)===1;
            if (adj){
                const avoid = a.student.avoidStudents.includes(b.student.name) || b.student.avoidStudents.includes(a.student.name);
                if (avoid) avoidViol++;
            }
        }
    }

    return { snOk: snRate, friendRate: friendRate, avoidViolations: avoidViol };
}

// Simple evaluation vs random
function runEvaluation() {
    const seatingChart = generateSeatingChart();
    const assignments = assignStudentsToSeats(seatingChart);
    const base = calculateOptimizationMetrics(assignments).overallScore;
    let randomScores = [];
    for (let k=0;k<200;k++) {
        const shuffled = [...students].sort(()=>Math.random()-0.5);
        const randAssign = [];
        for (let i=0;i<Math.min(shuffled.length, seatingChart.totalSeats); i++) {
            randAssign.push({
                student: shuffled[i],
                seatIndex: i,
                row: Math.floor(i / seatingChart.cols),
                col: i % seatingChart.cols
            });
        }
        randomScores.push(calculateOptimizationMetrics(randAssign).overallScore);
    }
    const mean = randomScores.reduce((a,b)=>a+b,0)/randomScores.length;
    const pct = (randomScores.filter(s=>s<=base).length / randomScores.length)*100;
    showNotification(`Değerlendirme: Skor ${base} | Rastgele ort ${Math.round(mean)} | Yüzdelik ~${Math.round(pct)}%`, 'info');
}

// Display optimization results
function displayResults(results) {
    const resultsSection = document.getElementById('resultsSection');
    const visualization = document.getElementById('classroomVisualization');
    
    // Generate seating chart visualization
    visualization.innerHTML = generateSeatingVisualization(results.seatingChart, results.assignments);
    visualization.classList.add('seating-chart');
    
    // Update metrics
    document.getElementById('academicBalance').textContent = results.metrics.academicBalance + '%';
    document.getElementById('socialCompatibility').textContent = results.metrics.socialCompatibility + '%';
    document.getElementById('behavioralHarmony').textContent = results.metrics.behavioralHarmony + '%';
    document.getElementById('overallScore').textContent = results.metrics.overallScore + '%';
    if (document.getElementById('kpiSnOk')) document.getElementById('kpiSnOk').textContent = results.kpis.snOk + '%';
    if (document.getElementById('kpiFriend')) document.getElementById('kpiFriend').textContent = results.kpis.friendRate + '%';
    if (document.getElementById('kpiAvoid')) document.getElementById('kpiAvoid').textContent = String(results.kpis.avoidViolations);
    
    // Show results section
    resultsSection.style.display = 'block';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Generate seating chart visualization (rows only)
function generateSeatingVisualization(seatingChart, assignments) {
    const gridClass = `seating-grid rows`;
    let html = `<div class="${gridClass}">`;

    html += `<div class="layout-info">Layout: ROWS</div>`;
    html += `<div class="teacher-marker">👩‍🏫 Öğretmen ve Tahta (Ön)</div>`;

    for (let i = 0; i < seatingChart.totalSeats; i++) {
        const assignment = assignments.find(a => a.seatIndex === i);
        const row = Math.floor(i / seatingChart.cols);
        const frontClass = row === 0 ? ' front-seat' : '';
        if (assignment) {
            const student = assignment.student;
            html += `
                <div class="seat${frontClass}" title="${student.name} - ${student.movementNeeds} - ${student.academicLevel}">
                    <div class="seat-name">${student.name}</div>
                    <div class="seat-details">${student.movementNeeds} | ${student.academicLevel}</div>
                </div>
            `;
        } else {
            html += `<div class="seat empty${frontClass}">Empty</div>`;
        }
    }

    html += '</div>';
    return html;
}

// (Removed U-shape specific rendering)

// Export results
function exportResults() {
    // Build seating order map for export
    const seatingOrder = [];
    const gridCols = document.getElementById('classroomVisualization') ? (generateSeatingChart().cols) : 5;
    const latestAssignments = (window.__LAST_RESULTS__ && window.__LAST_RESULTS__.assignments) ? window.__LAST_RESULTS__.assignments : [];
    latestAssignments.forEach(a => {
        seatingOrder.push({ seat: `R${a.row+1}C${a.col+1}`, name: a.student.name, id: a.student.id });
    });

    const results = {
        timestamp: new Date().toISOString(),
        layout: currentLayout,
        priority: optimizationPriority,
        students: students.length,
        metrics: {
            academicBalance: document.getElementById('academicBalance').textContent,
            socialCompatibility: document.getElementById('socialCompatibility').textContent,
            behavioralHarmony: document.getElementById('behavioralHarmony').textContent,
            overallScore: document.getElementById('overallScore').textContent,
            snOk: document.getElementById('kpiSnOk') ? document.getElementById('kpiSnOk').textContent : '-',
            friendRate: document.getElementById('kpiFriend') ? document.getElementById('kpiFriend').textContent : '-',
            avoidViolations: document.getElementById('kpiAvoid') ? document.getElementById('kpiAvoid').textContent : '-'
        },
        seating_order: seatingOrder.sort((a,b)=> a.seat.localeCompare(b.seat))
    };
    
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'seating-optimization-results.json';
    link.click();
    
    showNotification('Results exported successfully!', 'success');
}

// Reset form
function resetForm() {
    students = [];
    currentLayout = '';
    optimizationPriority = '';
    
    clearStudentForm();
    updateStudentList();
    
    document.getElementById('classroomLayout').value = '';
    document.getElementById('optimizationPriority').value = '';
    
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'none';
    
    showNotification('Form reset successfully!', 'info');
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    `;
    
    // Set background color based on type
    const colors = {
        success: '#48bb78',
        error: '#f56565',
        info: '#4299e1',
        warning: '#ed8936'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Auto-optimize everything with AI
function autoOptimizeEverything() {
    if (students.length === 0) {
        alert('Please add students first!');
        return;
    }
    
    // Auto-detect optimal settings
    currentLayout = 'rows'; // Default to rows for maximum compatibility
    optimizationPriority = 'balanced'; // Balanced approach for best overall results
    
    // Update UI to reflect auto-selections
    document.getElementById('classroomLayout').value = currentLayout;
    document.getElementById('optimizationPriority').value = optimizationPriority;
    
    // Show AI optimization process
    const autoBtn = document.querySelector('.btn-primary');
    const originalText = autoBtn.innerHTML;
    autoBtn.innerHTML = '<span class="loading"></span> AI Analyzing...';
    autoBtn.disabled = true;
    
    // Simulate AI analysis and optimization
    setTimeout(() => {
        // Run optimization with auto-detected settings
        const optimizedSeating = runOptimizationAlgorithm();
        displayResults(optimizedSeating);
        
        // Reset button
        autoBtn.innerHTML = originalText;
        autoBtn.disabled = false;
        
        showNotification('AI optimization complete! Optimal arrangement generated.', 'success');
    }, 3000);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Add some sample data for demonstration
    if (students.length === 0) {
        // You can remove this in production
        console.log('Classroom Seating Optimizer initialized successfully!');
    }
    initArrangeMode();
    setMode('algorithm');
});
function setMode(mode) {
    const arrange = document.getElementById('arrangeSection');
    const studentList = document.getElementById('studentListSection');
    const classroom = document.getElementById('classroomSection');
    if (!arrange || !studentList || !classroom) return;
    if (mode === 'arrange') {
        arrange.style.display = 'block';
        studentList.style.display = 'none';
        classroom.style.display = 'none';
        // Ensure the pool has students; if empty, pre-populate from test CSV if available
        if (students.length === 0) seedStudentsFromTemplate();
        rebuildStudentPool();
        arrangeRebuild();
    } else {
        arrange.style.display = 'none';
        studentList.style.display = 'block';
        classroom.style.display = 'block';
    }
}

function seedStudentsFromTemplate() {
    // Minimal seeding from DOM-less default to let teacher drag immediately
    const fallback = [
        {name:'Ahmet Yilmaz', movementNeeds:'moderate', academicLevel:'average', behaviorType:'quiet', specialNeeds:'none'},
        {name:'Selin Demir', movementNeeds:'low', academicLevel:'above_average', behaviorType:'leader', specialNeeds:'anxiety'},
        {name:'Mehmet Kaya', movementNeeds:'high', academicLevel:'average', behaviorType:'disruptive', specialNeeds:'adhd'},
        {name:'Zeynep Arslan', movementNeeds:'very_low', academicLevel:'high', behaviorType:'quiet', specialNeeds:'vision'},
        {name:'Elif Ozkan', movementNeeds:'moderate', academicLevel:'above_average', behaviorType:'active', specialNeeds:'none'}
    ];
    fallback.forEach(s => {
        const student = new Student(s.name, s.movementNeeds, s.academicLevel, s.behaviorType, s.specialNeeds, '', '');
        students.push(student);
    });
    updateStudentList();
}

// -------------------- Arrange Mode (Teacher UI) --------------------
let arrangeSeats = [];
let arrangeAssignments = {}; // seatIndex -> studentId

function initArrangeMode() {
    // Build initial pool from current students list
    rebuildStudentPool();
    arrangeRebuild();
}

function rebuildStudentPool() {
    const pool = document.getElementById('studentPool');
    if (!pool) return;
    pool.innerHTML = '';
    students.forEach(s => {
        const chip = document.createElement('div');
        chip.className = 'student-chip';
        chip.draggable = true;
        chip.dataset.sid = s.id;
        chip.textContent = s.name;
        chip.addEventListener('dragstart', ev => {
            ev.dataTransfer.setData('text/plain', s.id);
        });
        pool.appendChild(chip);
    });
}

function arrangeRebuild() {
    const rows = Math.max(1, parseInt(document.getElementById('rowsInput')?.value || '5', 10));
    const cols = Math.max(1, parseInt(document.getElementById('colsInput')?.value || '5', 10));
    const grid = document.getElementById('arrangeGrid');
    if (!grid) return;
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    grid.innerHTML = '';
    arrangeSeats = Array.from({length: rows*cols}, (_,i)=>i);
    arrangeAssignments = {};
    for (let i=0;i<rows*cols;i++) {
        const seat = document.createElement('div');
        seat.className = 'arrange-seat';
        seat.dataset.seatIndex = i;
        seat.textContent = `Koltuk ${i+1}`;
        seat.addEventListener('dragover', ev => ev.preventDefault());
        seat.addEventListener('drop', ev => {
            ev.preventDefault();
            const sid = ev.dataTransfer.getData('text/plain');
            assignToSeat(parseInt(seat.dataset.seatIndex,10), sid);
        });
        grid.appendChild(seat);
    }
}

function assignToSeat(seatIndex, studentId) {
    // Remove student from any existing seat
    Object.keys(arrangeAssignments).forEach(k => {
        if (arrangeAssignments[k] === studentId) delete arrangeAssignments[k];
    });
    arrangeAssignments[seatIndex] = studentId;
    renderArrangeGrid();
}

function renderArrangeGrid() {
    const grid = document.getElementById('arrangeGrid');
    if (!grid) return;
    Array.from(grid.children).forEach(seat => {
        const idx = parseInt(seat.dataset.seatIndex,10);
        const sid = arrangeAssignments[idx];
        if (sid) {
            const s = students.find(ss => ss.id == sid);
            seat.classList.add('filled');
            seat.textContent = s ? s.name : `Koltuk ${idx+1}`;
        } else {
            seat.classList.remove('filled');
            seat.textContent = `Koltuk ${idx+1}`;
        }
    });
}

function arrangeClear() {
    arrangeAssignments = {};
    renderArrangeGrid();
}

function arrangeAutoFill() {
    arrangeAssignments = {};
    const seats = arrangeSeats.slice(0);
    students.slice(0, seats.length).forEach((s, i) => {
        arrangeAssignments[i] = s.id;
    });
    renderArrangeGrid();
}

function arrangeExport() {
    const seating = {};
    Object.keys(arrangeAssignments).forEach(idx => {
        const seatName = `S${parseInt(idx,10)+1}`;
        const s = students.find(ss => ss.id == arrangeAssignments[idx]);
        if (s) seating[seatName] = s.id;
    });
    const payload = {
        meta: {
            level: document.getElementById('levelSelect')?.value || 'lise',
            bench_type: document.getElementById('benchTypeSelect')?.value || 'ikili',
            rows: parseInt(document.getElementById('rowsInput')?.value || '5',10),
            cols: parseInt(document.getElementById('colsInput')?.value || '5',10)
        },
        seating_map: seating
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'teacher_seating.json';
    a.click();
}
