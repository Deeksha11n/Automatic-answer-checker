// Data Storage
// Data Storage----
// let currentUser = null;
// let currentRole = null;
// let loginModalRole = null;
// let tests = [];
// let submissions = [];
// let questionCounter = 0;
// let currentTestId = null;

// Initialize with sample test----
// tests.push({
//     id: 1,
//     title: "Object Oriented Programming Basics",
//     subject: "Programming",
//     teacher: "demo_teacher",
//     questions: [
//         {
//             type: "text",
//             question: "What is a class in OOP?",
//             answer: "A class is a user-defined data type that serves as a blueprint or template for creating objects",
//             keywords: ["user", "defined", "blueprint", "template", "object", "create", "data", "type"],
//             marks: 10,
//             minKeywords: 6
//         },
//         {
//             type: "mcq",
//             question: "Which keyword is used to create an object in Java?",
//             options: ["class", "new", "object", "create"],
//             correctAnswer: 1,
//             marks: 5
//         }
//     ],
//     totalMarks: 15,
//     createdAt: new Date().toLocaleString()
// });

// Modal Functions----
// function openLoginModal(role) {
//     loginModalRole = role;
//     document.getElementById('modalTitle').textContent = role === 'teacher' ? 'Teacher Login' : 'Student Login';
//     document.getElementById('loginModal').classList.add('active');
// }

// function closeLoginModal() {
//     document.getElementById('loginModal').classList.remove('active');
//     document.getElementById('username').value = '';
//     document.getElementById('password').value = '';
// }

// function handleLogin() {
//     const username = document.getElementById('username').value.trim();
//     const password = document.getElementById('password').value;

//     if (!username || !password) {
//         alert('Please enter username and password');
//         return;
//     }

//     if (password === '123') {
//         currentUser = username;
//         currentRole = loginModalRole;
//         closeLoginModal();
//         document.getElementById('homePage').style.display = 'none';

//         if (currentRole === 'teacher') {
//             document.getElementById('teacherUsername').textContent = username;
//             document.getElementById('teacherDashboard').classList.add('active');
//             loadTeacherTests();
//         } else {
//             document.getElementById('studentUsername').textContent = username;
//             document.getElementById('studentDashboard').classList.add('active');
//             loadAvailableTests();
//         }
//     } else {
//         alert('Invalid password! Use "123" for demo');
//     }
// }

// function logout() {
//     currentUser = null;
//     currentRole = null;
//     document.getElementById('homePage').style.display = 'flex';
//     document.getElementById('teacherDashboard').classList.remove('active');
//     document.getElementById('studentDashboard').classList.remove('active');
//     document.getElementById('testInterface').classList.remove('active');
// }

// Tab Switching---
// function switchTab(role, tabName) {
//     const tabs = document.querySelectorAll(`#${role}Dashboard .tab`);
//     const contents = document.querySelectorAll(`#${role}Dashboard .tab-content`);
    
//     tabs.forEach(tab => tab.classList.remove('active'));
//     contents.forEach(content => content.classList.remove('active'));
    
//     event.target.classList.add('active');
//     document.getElementById(`${role}-${tabName}`).classList.add('active');

//     if (role === 'teacher' && tabName === 'manage') loadTeacherTests();
//     if (role === 'teacher' && tabName === 'results') loadAllResults();
//     if (role === 'student' && tabName === 'tests') loadAvailableTests();
//     if (role === 'student' && tabName === 'myresults') loadMyResults();
// }

// Add Questions---
// function addTextQuestion() {
//     questionCounter++;
//     const container = document.getElementById('questionsContainer');
//     const questionDiv = document.createElement('div');
//     questionDiv.className = 'question-card';
//     questionDiv.innerHTML = `
//         <h4>Text Question ${questionCounter}</h4>
//         <div class="form-group">
//             <label>Question</label>
//             <input type="text" class="form-control question-text" placeholder="Enter your question">
//         </div>
//         <div class="form-group">
//             <label>Teacher's Answer (Only you can see this)</label>
//             <textarea class="form-control teacher-answer" rows="3" placeholder="Enter the correct answer"></textarea>
//         </div>
//         <div class="form-group">
//             <label>Keywords (comma separated - for auto-checking)</label>
//             <input type="text" class="form-control question-keywords" placeholder="e.g., class, object, blueprint, user defined">
//         </div>
//         <div class="form-group">
//             <label>Minimum Keywords Required (out of total)</label>
//             <input type="number" class="form-control min-keywords" value="6" min="1">
//         </div>
//         <div class="form-group">
//             <label>Marks</label>
//             <input type="number" class="form-control question-marks" value="10" min="1">
//         </div>
//         <button class="btn btn-danger" onclick="removeQuestion(this)">Remove</button>
//     `;
//     container.appendChild(questionDiv);
// }

// function addMCQQuestion() {
//     questionCounter++;
//     const container = document.getElementById('questionsContainer');
//     const questionDiv = document.createElement('div');
//     questionDiv.className = 'question-card';
//     questionDiv.innerHTML = `
//         <h4>MCQ Question ${questionCounter}</h4>
//         <div class="form-group">
//             <label>Question</label>
//             <input type="text" class="form-control mcq-question" placeholder="Enter MCQ question">
//         </div>
//         <div class="form-group">
//             <label>Option A</label>
//             <input type="text" class="form-control mcq-option-0" placeholder="Option A">
//         </div>
//         <div class="form-group">
//             <label>Option B</label>
//             <input type="text" class="form-control mcq-option-1" placeholder="Option B">
//         </div>
//         <div class="form-group">
//             <label>Option C</label>
//             <input type="text" class="form-control mcq-option-2" placeholder="Option C">
//         </div>
//         <div class="form-group">
//             <label>Option D</label>
//             <input type="text" class="form-control mcq-option-3" placeholder="Option D">
//         </div>
//         <div class="form-group">
//             <label>Correct Answer</label>
//             <select class="form-control mcq-correct">
//                 <option value="0">Option A</option>
//                 <option value="1">Option B</option>
//                 <option value="2">Option C</option>
//                 <option value="3">Option D</option>
//             </select>
//         </div>
//         <div class="form-group">
//             <label>Marks</label>
//             <input type="number" class="form-control mcq-marks" value="5" min="1">
//         </div>
//         <button class="btn btn-danger" onclick="removeQuestion(this)">Remove</button>
//     `;
//     container.appendChild(questionDiv);
// }

// function removeQuestion(btn) {
//     btn.parentElement.remove();
// }

// Create Test----
// function createTest() {
//     const title = document.getElementById('testTitle').value.trim();
//     const subject = document.getElementById('testSubject').value;

//     if (!title) {
//         alert('Please enter test title');
//         return;
//     }

//     const questionCards = document.querySelectorAll('#questionsContainer .question-card');
//     if (questionCards.length === 0) {
//         alert('Please add at least one question');
//         return;
//     }

//     const questions = [];
//     let totalMarks = 0;

//     questionCards.forEach(card => {
//         if (card.querySelector('.question-text')) {
//             // Text Question
//             const q = card.querySelector('.question-text').value.trim();
//             const ans = card.querySelector('.teacher-answer').value.trim();
//             const keywords = card.querySelector('.question-keywords').value.split(',').map(k => k.trim().toLowerCase()).filter(k => k);
//             const minKeywords = parseInt(card.querySelector('.min-keywords').value);
//             const marks = parseInt(card.querySelector('.question-marks').value);

//             if (q && ans && keywords.length > 0) {
//                 questions.push({
//                     type: 'text',
//                     question: q,
//                     answer: ans,
//                     keywords: keywords,
//                     minKeywords: minKeywords,
//                     marks: marks
//                 });
//                 totalMarks += marks;
//             }
//         } else {
//             // MCQ Question
//             const q = card.querySelector('.mcq-question').value.trim();
//             const options = [
//                 card.querySelector('.mcq-option-0').value.trim(),
//                 card.querySelector('.mcq-option-1').value.trim(),
//                 card.querySelector('.mcq-option-2').value.trim(),
//                 card.querySelector('.mcq-option-3').value.trim()
//             ];
//             const correct = parseInt(card.querySelector('.mcq-correct').value);
//             const marks = parseInt(card.querySelector('.mcq-marks').value);

//             if (q && options.every(opt => opt)) {
//                 questions.push({
//                     type: 'mcq',
//                     question: q,
//                     options: options,
//                     correctAnswer: correct,
//                     marks: marks
//                 });
//                 totalMarks += marks;
//             }
//         }
//     });

//     const test = {
//         id: tests.length + 1,
//         title: title,
//         subject: subject,
//         teacher: currentUser,
//         questions: questions,
//         totalMarks: totalMarks,
//         createdAt: new Date().toLocaleString()
//     };

//     tests.push(test);
//     alert('Test created successfully! ✅');
    
//     // Clear form
//     document.getElementById('testTitle').value = '';
//     document.getElementById('questionsContainer').innerHTML = '';
//     questionCounter = 0;
// }

// Load Teacher Tests---
// function loadTeacherTests() {
//     const container = document.getElementById('teacherTestsList');
//     const teacherTests = tests.filter(t => t.teacher === currentUser);
    
//     if (teacherTests.length === 0) {
//         container.innerHTML = '<p>No tests created yet.</p>';
//         return;
//     }

//     container.innerHTML = '';
//     teacherTests.forEach(test => {
//         const card = document.createElement('div');
//         card.className = 'test-card';
//         card.innerHTML = `
//             <h3>${test.title}</h3>
//             <p><strong>Subject:</strong> ${test.subject}</p>
//             <p><strong>Questions:</strong> ${test.questions.length}</p>
//             <p><strong>Total Marks:</strong> ${test.totalMarks}</p>
//             <p><strong>Created:</strong> ${test.createdAt}</p>
//             <button class="btn btn-secondary" onclick="viewTestDetails(${test.id})">View Details</button>
//             <button class="btn btn-danger" onclick="deleteTest(${test.id})">Delete</button>
//         `;
//         container.appendChild(card);
//     });
// }

// function viewTestDetails(testId) {
//     const test = tests.find(t => t.id === testId);
//     if (!test) return;

//     let html = `<h3>${test.title}</h3>`;
//     test.questions.forEach((q, i) => {
//         html += `<div class="question-card"><h4>Q${i+1}. ${q.question}</h4>`;
//         if (q.type === 'text') {
//             html += `<p><strong>Teacher's Answer:</strong> ${q.answer}</p>`;
//             html += `<div class="keyword-display"><strong>Keywords:</strong> ${q.keywords.map(k => `<span class="keyword-tag">${k}</span>`).join('')}</div>`;
//             html += `<p><strong>Min Keywords Required:</strong> ${q.minKeywords}/${q.keywords.length}</p>`;
//         } else {
//             html += `<p><strong>Options:</strong></p><ul>`;
//             q.options.forEach((opt, j) => {
//                 html += `<li>${opt} ${j === q.correctAnswer ? '✅ (Correct)' : ''}</li>`;
//             });
//             html += `</ul>`;
//         }
//         html += `<p><strong>Marks:</strong> ${q.marks}</p></div>`;
//     });

//     const container = document.getElementById('teacherTestsList');
//     container.innerHTML = html + '<button class="btn btn-secondary" onclick="loadTeacherTests()">← Back to Tests</button>';
// }

// function deleteTest(testId) {
//     if (confirm('Are you sure you want to delete this test?')) {
//         tests = tests.filter(t => t.id !== testId);
//         submissions = submissions.filter(s => s.testId !== testId);
//         loadTeacherTests();
//         alert('Test deleted successfully!');
//     }
// }

// Load All Results (for teachers)--
// function loadAllResults() {
//     const container = document.getElementById('allResultsList');
//     const teacherTests = tests.filter(t => t.teacher === currentUser);
//     const teacherTestIds = teacherTests.map(t => t.id);
//     const relevantSubmissions = submissions.filter(s => teacherTestIds.includes(s.testId));

//     if (relevantSubmissions.length === 0) {
//         container.innerHTML = '<p>No submissions yet.</p>';
//         return;
//     }

//     container.innerHTML = '';
//     relevantSubmissions.forEach(sub => {
//         const test = tests.find(t => t.id === sub.testId);
//         const card = document.createElement('div');
//         card.className = 'result-card';
//         card.innerHTML = `
//             <h3>${sub.studentName} - ${test.title}</h3>
//             <p><strong>Score:</strong> ${sub.score}/${test.totalMarks}</p>
//             <p><strong>Percentage:</strong> ${((sub.score / test.totalMarks) * 100).toFixed(2)}%</p>
//             <p><strong>Submitted:</strong> ${sub.submittedAt}</p>
//             <button class="btn btn-secondary" onclick="viewSubmissionDetails(${sub.id})">View Details</button>
//         `;
//         container.appendChild(card);
//     });
// }

// function viewSubmissionDetails(submissionId) {
//     const submission = submissions.find(s => s.id === submissionId);
//     if (!submission) return;

//     const test = tests.find(t => t.id === submission.testId);
//     let html = `<h3>${submission.studentName} - ${test.title}</h3>`;
//     html += `<div class="score-display"><h2>${submission.score}/${test.totalMarks}</h2><p>Score: ${((submission.score / test.totalMarks) * 100).toFixed(2)}%</p></div>`;

//     submission.answers.forEach((ans, i) => {
//         const q = test.questions[i];
//         html += `<div class="result-card"><h4>Q${i+1}. ${q.question}</h4>`;
        
//         if (q.type === 'text') {
//             html += `<p><strong>Student's Answer:</strong> ${ans.answer}</p>`;
//             html += `<p><strong>Teacher's Answer:</strong> ${q.answer}</p>`;
//             html += `<div class="keyword-display"><strong>Keywords Analysis:</strong><br>`;
//             q.keywords.forEach(kw => {
//                 const matched = ans.matchedKeywords.includes(kw);
//                 html += `<span class="keyword-tag ${matched ? 'matched' : 'unmatched'}">${kw}</span>`;
//             });
//             html += `</div>`;
//             html += `<p><strong>Matched:</strong> ${ans.matchedKeywords.length}/${q.keywords.length} keywords</p>`;
//         } else {
//             html += `<p><strong>Student's Answer:</strong> ${q.options[ans.selectedOption]}</p>`;
//             html += `<p><strong>Correct Answer:</strong> ${q.options[q.correctAnswer]}</p>`;
//         }
        
//         html += `<p><strong>Score:</strong> ${ans.score}/${q.marks}</p>`;
//         html += ans.feedback ? `<div class="feedback-box">${ans.feedback}</div>` : '';
//         html += `</div>`;
//     });

//     const container = document.getElementById('allResultsList');
//     container.innerHTML = html + '<button class="btn btn-secondary" onclick="loadAllResults()">← Back to Results</button>';
// }

// Student Functions---
// function loadAvailableTests() {
//     const container = document.getElementById('availableTestsList');
    
//     if (tests.length === 0) {
//         container.innerHTML = '<p>No tests available at the moment.</p>';
//         return;
//     }

//     container.innerHTML = '';
//     tests.forEach(test => {
//         const alreadyTaken = submissions.some(s => s.testId === test.id && s.studentName === currentUser);
//         const card = document.createElement('div');
//         card.className = 'test-card';
//         card.innerHTML = `
//             <h3>${test.title}</h3>
//             <p><strong>Subject:</strong> ${test.subject}</p>
//             <p><strong>Teacher:</strong> ${test.teacher}</p>
//             <p><strong>Questions:</strong> ${test.questions.length}</p>
//             <p><strong>Total Marks:</strong> ${test.totalMarks}</p>
//             ${alreadyTaken ? 
//                 '<p style="color: green; font-weight: bold;">✅ Already Taken</p>' : 
//                 `<button class="btn" onclick="startTest(${test.id})">Start Test</button>`
//             }
//         `;
//         container.appendChild(card);
//     });
// }

// function startTest(testId) {
//     currentTestId = testId;
//     const test = tests.find(t => t.id === testId);
    
//     document.getElementById('testTakingTitle').textContent = test.title;
//     document.getElementById('studentDashboard').classList.remove('active');
//     document.getElementById('testInterface').classList.add('active');

//     const container = document.getElementById('testQuestionsDisplay');
//     container.innerHTML = '';

//     test.questions.forEach((q, i) => {
//         const qCard = document.createElement('div');
//         qCard.className = 'question-card';
//         qCard.innerHTML = `<h4>Q${i+1}. ${q.question} (${q.marks} marks)</h4>`;

//         if (q.type === 'text') {
//             qCard.innerHTML += `
//                 <div class="form-group">
//                     <label>Your Answer:</label>
//                     <textarea class="form-control student-answer" data-index="${i}" rows="4" placeholder="Type your answer here..."></textarea>
//                 </div>
//             `;
//         } else {
//             qCard.innerHTML += '<div class="mcq-options">';
//             q.options.forEach((opt, j) => {
//                 qCard.innerHTML += `
//                     <label class="mcq-option">
//                         <input type="radio" name="q${i}" value="${j}" data-index="${i}">
//                         ${opt}
//                     </label>
//                 `;
//             });
//             qCard.innerHTML += '</div>';
//         }

//         container.appendChild(qCard);
//     });
// }

// function backToStudentDashboard() {
//     document.getElementById('testInterface').classList.remove('active');
//     document.getElementById('studentDashboard').classList.add('active');
//     currentTestId = null;
// }

// function submitAnswers() {
//     if (!confirm('Are you sure you want to submit? You cannot change your answers after submission.')) {
//         return;
//     }

//     const test = tests.find(t => t.id === currentTestId);
//     const answers = [];
//     let totalScore = 0;

//     test.questions.forEach((q, i) => {
//         if (q.type === 'text') {
//             const answerText = document.querySelector(`.student-answer[data-index="${i}"]`).value.trim().toLowerCase();
//             const matchedKeywords = q.keywords.filter(kw => answerText.includes(kw));
//             const score = matchedKeywords.length >= q.minKeywords ? q.marks : Math.floor((matchedKeywords.length / q.minKeywords) * q.marks);
            
//             totalScore += score;
            
//             let feedback = '';
//             if (matchedKeywords.length >= q.minKeywords) {
//                 feedback = '✅ Good answer! All required keywords found.';
//             } else {
//                 feedback = `⚠️ Partial credit. Found ${matchedKeywords.length}/${q.keywords.length} keywords. Required: ${q.minKeywords}`;
//             }

//             answers.push({
//                 type: 'text',
//                 answer: answerText,
//                 matchedKeywords: matchedKeywords,
//                 score: score,
//                 feedback: feedback
//             });
//         } else {
//             const selected = document.querySelector(`input[name="q${i}"]:checked`);
//             const selectedOption = selected ? parseInt(selected.value) : -1;
//             const score = selectedOption === q.correctAnswer ? q.marks : 0;
            
//             totalScore += score;
            
//             answers.push({
//                 type: 'mcq',
//                 selectedOption: selectedOption,
//                 score: score,
//                 feedback: selectedOption === q.correctAnswer ? '✅ Correct!' : '❌ Incorrect'
//             });
//         }
//     });

//     const submission = {
//         id: submissions.length + 1,
//         testId: currentTestId,
//         studentName: currentUser,
//         answers: answers,
//         score: totalScore,
//         submittedAt: new Date().toLocaleString()
//     };

//     submissions.push(submission);
    
//     alert(`Test submitted successfully! Your score: ${totalScore}/${test.totalMarks}`);
//     backToStudentDashboard();
//     loadMyResults();
// }

// function loadMyResults() {
//     const container = document.getElementById('myResultsList');
//     const mySubmissions = submissions.filter(s => s.studentName === currentUser);

//     if (mySubmissions.length === 0) {
//         container.innerHTML = '<p>You haven\'t taken any tests yet.</p>';
//         return;
//     }

//     container.innerHTML = '';
//     mySubmissions.forEach(sub => {
//         const test = tests.find(t => t.id === sub.testId);
//         const percentage = ((sub.score / test.totalMarks) * 100).toFixed(2);
//         const card = document.createElement('div');
//         card.className = 'result-card';
//         card.innerHTML = `
//             <h3>${test.title}</h3>
//             <p><strong>Subject:</strong> ${test.subject}</p>
//             <p><strong>Score:</strong> ${sub.score}/${test.totalMarks} (${percentage}%)</p>
//             <p><strong>Submitted:</strong> ${sub.submittedAt}</p>
//             <button class="btn btn-secondary" onclick="viewMySubmissionDetails(${sub.id})">View Detailed Results</button>
//         `;
//         container.appendChild(card);
//     });
// }

// function viewMySubmissionDetails(submissionId) {
//     const submission = submissions.find(s => s.id === submissionId);
//     if (!submission) return;

//     const test = tests.find(t => t.id === submission.testId);
//     const percentage = ((submission.score / test.totalMarks) * 100).toFixed(2);
    
//     let html = `<h3>${test.title} - Detailed Results</h3>`;
//     html += `<div class="score-display">
//         <h2>${submission.score}/${test.totalMarks}</h2>
//         <p>Percentage: ${percentage}%</p>
//         <p>${percentage >= 90 ? '🌟 Excellent!' : percentage >= 70 ? '👍 Good Job!' : percentage >= 50 ? '✅ Pass' : '📚 Keep Learning!'}</p>
//     </div>`;

//     submission.answers.forEach((ans, i) => {
//         const q = test.questions[i];
//         html += `<div class="result-card"><h4>Q${i+1}. ${q.question}</h4>`;
        
//         if (q.type === 'text') {
//             html += `<p><strong>Your Answer:</strong> ${ans.answer}</p>`;
//             html += `<p><strong>Correct Answer:</strong> ${q.answer}</p>`;
//             html += `<div class="keyword-display"><strong>Keyword Analysis:</strong><br>`;
//             q.keywords.forEach(kw => {
//                 const matched = ans.matchedKeywords.includes(kw);
//                 html += `<span class="keyword-tag ${matched ? 'matched' : 'unmatched'}">${kw} ${matched ? '✓' : '✗'}</span>`;
//             });
//             html += `</div>`;
//             html += `<p><strong>Keywords Matched:</strong> ${ans.matchedKeywords.length}/${q.keywords.length}</p>`;
//         } else {
//             html += `<p><strong>Your Answer:</strong> ${ans.selectedOption >= 0 ? q.options[ans.selectedOption] : 'Not answered'}</p>`;
//             html += `<p><strong>Correct Answer:</strong> ${q.options[q.correctAnswer]}</p>`;
//         }
        
//         html += `<div class="feedback-box">${ans.feedback}</div>`;
//         html += `<p><strong>Score:</strong> ${ans.score}/${q.marks}</p>`;
//         html += `</div>`;
//     });

//     const container = document.getElementById('myResultsList');
//     container.innerHTML = html + '<button class="btn btn-secondary" onclick="loadMyResults()">← Back to My Results</button>';
// }


// 22222222


// Data Storage
// let currentUser = null;
// let currentRole = null;
// let loginModalRole = null;
// let tests = [];
// let submissions = [];
// let questionCounter = 0;
// let currentTestId = null;

// Initialize with sample test
// tests.push({
//     id: 1,
//     title: "Object Oriented Programming Basics",
//     subject: "Programming",
//     teacher: "demo_teacher",
//     questions: [
//         {
//             type: "text",
//             question: "What is a class in OOP?",
//             answer: "A class is a user-defined data type that serves as a blueprint or template for creating objects",
//             keywords: ["user", "defined", "blueprint", "template", "object", "create", "data", "type"],
//             marks: 10,
//             minKeywords: 6
//         },
//         {
//             type: "mcq",
//             question: "Which keyword is used to create an object in Java?",
//             options: ["class", "new", "object", "create"],
//             correctAnswer: 1,
//             marks: 5
//         }
//     ],
//     totalMarks: 15,
//     createdAt: new Date().toLocaleString()
// });

// Navigation Functions
// function showHome() {
//     document.getElementById('homePage').style.display = 'flex';
//     document.getElementById('aboutUsPage').classList.remove('active');
//     document.getElementById('contactUsPage').classList.remove('active');
// }

// function showAboutUs() {
//     document.getElementById('homePage').style.display = 'none';
//     document.getElementById('aboutUsPage').classList.add('active');
//     document.getElementById('contactUsPage').classList.remove('active');
// }

// function showContactUs() {
//     document.getElementById('homePage').style.display = 'none';
//     document.getElementById('aboutUsPage').classList.remove('active');
//     document.getElementById('contactUsPage').classList.add('active');
// }

// function handleContactForm(event) {
//     event.preventDefault();
//     alert('Thank you for your message! We will get back to you soon.');
//     event.target.reset();
// }

// // Modal Functions
// function openLoginModal(role) {
//     loginModalRole = role;
//     document.getElementById('modalTitle').textContent = role === 'teacher' ? 'Teacher Login' : 'Student Login';
//     document.getElementById('loginModal').classList.add('active');
// }

// function closeLoginModal() {
//     document.getElementById('loginModal').classList.remove('active');
//     document.getElementById('username').value = '';
//     document.getElementById('password').value = '';
// }

// function handleLogin() {
//     const username = document.getElementById('username').value.trim();
//     const password = document.getElementById('password').value;

//     if (!username || !password) {
//         alert('Please enter username and password');
//         return;
//     }

//     if (password === '123') {
//         currentUser = username;
//         currentRole = loginModalRole;
//         closeLoginModal();
//         document.getElementById('homePage').style.display = 'none';
//         document.getElementById('aboutUsPage').classList.remove('active');
//         document.getElementById('contactUsPage').classList.remove('active');

//         if (currentRole === 'teacher') {
//             document.getElementById('teacherUsername').textContent = username;
//             document.getElementById('teacherDashboard').classList.add('active');
//             loadTeacherTests();
//         } else {
//             document.getElementById('studentUsername').textContent = username;
//             document.getElementById('studentDashboard').classList.add('active');
//             loadAvailableTests();
//         }
//     } else {
//         alert('Invalid password! Use "123" for demo');
//     }
// }

// function logout() {
//     currentUser = null;
//     currentRole = null;
//     document.getElementById('homePage').style.display = 'flex';
//     document.getElementById('teacherDashboard').classList.remove('active');
//     document.getElementById('studentDashboard').classList.remove('active');
//     document.getElementById('testInterface').classList.remove('active');
//     document.getElementById('aboutUsPage').classList.remove('active');
//     document.getElementById('contactUsPage').classList.remove('active');
// }

// // Tab Switching
// function switchTab(role, tabName) {
//     const tabs = document.querySelectorAll(`#${role}Dashboard .tab`);
//     const contents = document.querySelectorAll(`#${role}Dashboard .tab-content`);
    
//     tabs.forEach(tab => tab.classList.remove('active'));
//     contents.forEach(content => content.classList.remove('active'));
    
//     event.target.classList.add('active');
//     document.getElementById(`${role}-${tabName}`).classList.add('active');

//     if (role === 'teacher' && tabName === 'manage') loadTeacherTests();
//     if (role === 'teacher' && tabName === 'results') loadAllResults();
//     if (role === 'student' && tabName === 'tests') loadAvailableTests();
//     if (role === 'student' && tabName === 'myresults') loadMyResults();
// }

// // Add Questions
// function addTextQuestion() {
//     questionCounter++;
//     const container = document.getElementById('questionsContainer');
//     const questionDiv = document.createElement('div');
//     questionDiv.className = 'question-card';
//     questionDiv.innerHTML = `
//         <h4>Text Question ${questionCounter}</h4>
//         <div class="form-group">
//             <label>Question</label>
//             <input type="text" class="form-control question-text" placeholder="Enter your question">
//         </div>
//         <div class="form-group">
//             <label>Teacher's Answer (Only you can see this)</label>
//             <textarea class="form-control teacher-answer" rows="3" placeholder="Enter the correct answer"></textarea>
//         </div>
//         <div class="form-group">
//             <label>Keywords (comma separated - for auto-checking)</label>
//             <input type="text" class="form-control question-keywords" placeholder="e.g., class, object, blueprint, user defined">
//         </div>
//         <div class="form-group">
//             <label>Minimum Keywords Required (out of total)</label>
//             <input type="number" class="form-control min-keywords" value="6" min="1">
//         </div>
//         <div class="form-group">
//             <label>Marks</label>
//             <input type="number" class="form-control question-marks" value="10" min="1">
//         </div>
//         <button class="btn btn-danger" onclick="removeQuestion(this)">Remove</button>
//     `;
//     container.appendChild(questionDiv);
// }

// function addMCQQuestion() {
//     questionCounter++;
//     const container = document.getElementById('questionsContainer');
//     const questionDiv = document.createElement('div');
//     questionDiv.className = 'question-card';
//     questionDiv.innerHTML = `
//         <h4>MCQ Question ${questionCounter}</h4>
//         <div class="form-group">
//             <label>Question</label>
//             <input type="text" class="form-control mcq-question" placeholder="Enter MCQ question">
//         </div>
//         <div class="form-group">
//             <label>Option A</label>
//             <input type="text" class="form-control mcq-option-0" placeholder="Option A">
//         </div>
//         <div class="form-group">
//             <label>Option B</label>
//             <input type="text" class="form-control mcq-option-1" placeholder="Option B">
//         </div>
//         <div class="form-group">
//             <label>Option C</label>
//             <input type="text" class="form-control mcq-option-2" placeholder="Option C">
//         </div>
//         <div class="form-group">
//             <label>Option D</label>
//             <input type="text" class="form-control mcq-option-3" placeholder="Option D">
//         </div>
//         <div class="form-group">
//             <label>Correct Answer</label>
//             <select class="form-control mcq-correct">
//                 <option value="0">Option A</option>
//                 <option value="1">Option B</option>
//                 <option value="2">Option C</option>
//                 <option value="3">Option D</option>
//             </select>
//         </div>
//         <div class="form-group">
//             <label>Marks</label>
//             <input type="number" class="form-control mcq-marks" value="5" min="1">
//         </div>
//         <button class="btn btn-danger" onclick="removeQuestion(this)">Remove</button>
//     `;
//     container.appendChild(questionDiv);
// }

// function removeQuestion(btn) {
//     btn.parentElement.remove();
// }

// // Create Test
// function createTest() {
//     const title = document.getElementById('testTitle').value.trim();
//     const subject = document.getElementById('testSubject').value;

//     if (!title) {
//         alert('Please enter test title');
//         return;
//     }

//     const questionCards = document.querySelectorAll('#questionsContainer .question-card');
//     if (questionCards.length === 0) {
//         alert('Please add at least one question');
//         return;
//     }

//     const questions = [];
//     let totalMarks = 0;

//     questionCards.forEach(card => {
//         if (card.querySelector('.question-text')) {
//             // Text Question
//             const q = card.querySelector('.question-text').value.trim();
//             const ans = card.querySelector('.teacher-answer').value.trim();
//             const keywords = card.querySelector('.question-keywords').value.split(',').map(k => k.trim().toLowerCase()).filter(k => k);
//             const minKeywords = parseInt(card.querySelector('.min-keywords').value);
//             const marks = parseInt(card.querySelector('.question-marks').value);

//             if (q && ans && keywords.length > 0) {
//                 questions.push({
//                     type: 'text',
//                     question: q,
//                     answer: ans,
//                     keywords: keywords,
//                     minKeywords: minKeywords,
//                     marks: marks
//                 });
//                 totalMarks += marks;
//             }
//         } else {
            // MCQ Question
    //         const q = card.querySelector('.mcq-question').value.trim();
    //         const options = [
    //             card.querySelector('.mcq-option-0').value.trim(),
    //             card.querySelector('.mcq-option-1').value.trim(),
    //             card.querySelector('.mcq-option-2').value.trim(),
    //             card.querySelector('.mcq-option-3').value.trim()
    //         ];
    //         const correct = parseInt(card.querySelector('.mcq-correct').value);
    //         const marks = parseInt(card.querySelector('.mcq-marks').value);

    //         if (q && options.every(opt => opt)) {
    //             questions.push({
    //                 type: 'mcq',
    //                 question: q,
    //                 options: options,
    //                 correctAnswer: correct,
    //                 marks: marks
    //             });
    //             totalMarks += marks;
    //         }
    //     }
    // });

    // const test = {
    //     id: tests.length + 1,
    //     title: title,
    //     subject: subject,
    //     teacher: currentUser,
    //     questions: questions,
    //     totalMarks: totalMarks,
    //     createdAt: new Date().toLocaleString()
    // };

    // tests.push(test);
    // alert('Test created successfully! ✅');
    
    // Clear form
//     document.getElementById('testTitle').value = '';
//     document.getElementById('questionsContainer').innerHTML = '';
//     questionCounter = 0;
// }

// Load Teacher Tests
// function loadTeacherTests() {
//     const container = document.getElementById('teacherTestsList');
//     const teacherTests = tests.filter(t => t.teacher === currentUser);
    
//     if (teacherTests.length === 0) {
//         container.innerHTML = '<p>No tests created yet.</p>';
//         return;
//     }

//     container.innerHTML = '';
//     teacherTests.forEach(test => {
//         const card = document.createElement('div');
//         card.className = 'test-card';
//         card.innerHTML = `
//             <h3>${test.title}</h3>
//             <p><strong>Subject:</strong> ${test.subject}</p>
//             <p><strong>Questions:</strong> ${test.questions.length}</p>
//             <p><strong>Total Marks:</strong> ${test.totalMarks}</p>
//             <p><strong>Created:</strong> ${test.createdAt}</p>
//             <button class="btn btn-secondary" onclick="viewTestDetails(${test.id})">View Details</button>
//             <button class="btn btn-danger" onclick="deleteTest(${test.id})">Delete</button>
//         `;
//         container.appendChild(card);
//     });
// }

// function viewTestDetails(testId) {
//     const test = tests.find(t => t.id === testId);
//     if (!test) return;

//     let html = `<h3>${test.title}</h3>`;
//     test.questions.forEach((q, i) => {
//         html += `<div class="question-card"><h4>Q${i+1}. ${q.question}</h4>`;
//         if (q.type === 'text') {
//             html += `<p><strong>Teacher's Answer:</strong> ${q.answer}</p>`;
//             html += `<div class="keyword-display"><strong>Keywords:</strong> ${q.keywords.map(k => `<span class="keyword-tag">${k}</span>`).join('')}</div>`;
//             html += `<p><strong>Min Keywords Required:</strong> ${q.minKeywords}/${q.keywords.length}</p>`;
//         } else {
//             html += `<p><strong>Options:</strong></p><ul>`;
//             q.options.forEach((opt, j) => {
//                 html += `<li>${opt} ${j === q.correctAnswer ? '✅ (Correct)' : ''}</li>`;
//             });
//             html += `</ul>`;
//         }
//         html += `<p><strong>Marks:</strong> ${q.marks}</p></div>`;
//     });

//     const container = document.getElementById('teacherTestsList');
//     container.innerHTML = html + '<button class="btn btn-secondary" onclick="loadTeacherTests()">← Back to Tests</button>';
// }

// function deleteTest(testId) {
//     if (confirm('Are you sure you want to delete this test?')) {
//         tests = tests.filter(t => t.id !== testId);
//         submissions = submissions.filter(s => s.testId !== testId);
//         loadTeacherTests();
//         alert('Test deleted successfully!');
//     }
// }


// Load All Results (for teachers)
// function loadAllResults() {
//     const container = document.getElementById('allResultsList');
//     const teacherTests = tests.filter(t => t.teacher === currentUser);
//     const teacherTestIds = teacherTests.map(t => t.id);
//     const relevantSubmissions = submissions.filter(s => teacherTestIds.includes(s.testId));

//     if (relevantSubmissions.length === 0) {
//         container.innerHTML = '<p>No submissions yet.</p>';
//         return;
//     }

//     container.innerHTML = '';
//     relevantSubmissions.forEach(sub => {
//         const test = tests.find(t => t.id === sub.testId);
//         const card = document.createElement('div');
//         card.className = 'result-card';
//         card.innerHTML = `
//             <h3>${sub.studentName} - ${test.title}</h3>
//             <p><strong>Score:</strong> ${sub.score}/${test.totalMarks}</p>
//             <p><strong>Percentage:</strong> ${((sub.score / test.totalMarks) * 100).toFixed(2)}%</p>
//             <p><strong>Submitted:</strong> ${sub.submittedAt}</p>
//             <button class="btn btn-secondary" onclick="viewSubmissionDetails(${sub.id})">View Details</button>
//         `;
//         container.appendChild(card);
//     });
// }

// function viewSubmissionDetails(submissionId) {
//     const submission = submissions.find(s => s.id === submissionId);
//     if (!submission) return;

//     const test = tests.find(t => t.id === submission.testId);
//     let html = `<h3>${submission.studentName} - ${test.title}</h3>`;
//     html += `<div class="score-display"><h2>${submission.score}/${test.totalMarks}</h2><p>Score: ${((submission.score / test.totalMarks) * 100).toFixed(2)}%</p></div>`;

//     submission.answers.forEach((ans, i) => {
//         const q = test.questions[i];
//         html += `<div class="result-card"><h4>Q${i+1}. ${q.question}</h4>`;
        
//         if (q.type === 'text') {
//             html += `<p><strong>Student's Answer:</strong> ${ans.answer}</p>`;
//             html += `<p><strong>Teacher's Answer:</strong> ${q.answer}</p>`;
//             html += `<div class="keyword-display"><strong>Keywords Analysis:</strong><br>`;
//             q.keywords.forEach(kw => {
//                 const matched = ans.matchedKeywords.includes(kw);
//                 html += `<span class="keyword-tag ${matched ? 'matched' : 'unmatched'}">${kw}</span>`;
//             });
//             html += `</div>`;
//             html += `<p><strong>Matched:</strong> ${ans.matchedKeywords.length}/${q.keywords.length} keywords</p>`;
//         } else {
//             html += `<p><strong>Student's Answer:</strong> ${q.options[ans.selectedOption]}</p>`;
//             html += `<p><strong>Correct Answer:</strong> ${q.options[q.correctAnswer]}</p>`;
//         }
        
//         html += `<p><strong>Score:</strong> ${ans.score}/${q.marks}</p>`;
//         html += ans.feedback ? `<div class="feedback-box">${ans.feedback}</div>` : '';
//         html += `</div>`;
//     });

//     const container = document.getElementById('allResultsList');
//     container.innerHTML = html + '<button class="btn btn-secondary" onclick="loadAllResults()">← Back to Results</button>';
// }

// Student Functions
// function loadAvailableTests() {
//     const container = document.getElementById('availableTestsList');
    
//     if (tests.length === 0) {
//         container.innerHTML = '<p>No tests available at the moment.</p>';
//         return;
//     }

//     container.innerHTML = '';
//     tests.forEach(test => {
//         const alreadyTaken = submissions.some(s => s.testId === test.id && s.studentName === currentUser);
//         const card = document.createElement('div');
//         card.className = 'test-card';
//         card.innerHTML = `
//             <h3>${test.title}</h3>
//             <p><strong>Subject:</strong> ${test.subject}</p>
//             <p><strong>Teacher:</strong> ${test.teacher}</p>
//             <p><strong>Questions:</strong> ${test.questions.length}</p>
//             <p><strong>Total Marks:</strong> ${test.totalMarks}</p>
//             ${alreadyTaken ? 
//                 '<p style="color: green; font-weight: bold;">✅ Already Taken</p>' : 
//                 `<button class="btn" onclick="startTest(${test.id})">Start Test</button>`
//             }
//         `;
//         container.appendChild(card);
//     });
// }

// function startTest(testId) {
//     currentTestId = testId;
//     const test = tests.find(t => t.id === testId);
    
//     document.getElementById('testTakingTitle').textContent = test.title;
//     document.getElementById('studentDashboard').classList.remove('active');
//     document.getElementById('testInterface').classList.add('active');

//     const container = document.getElementById('testQuestionsDisplay');
//     container.innerHTML = '';

//     test.questions.forEach((q, i) => {
//         const qCard = document.createElement('div');
//         qCard.className = 'question-card';
//         qCard.innerHTML = `<h4>Q${i+1}. ${q.question} (${q.marks} marks)</h4>`;

//         if (q.type === 'text') {
//             qCard.innerHTML += `
//                 <div class="form-group">
//                     <label>Your Answer:</label>
//                     <textarea class="form-control student-answer" data-index="${i}" rows="4" placeholder="Type your answer here..."></textarea>
//                 </div>
//             `;
//         } else {
//             qCard.innerHTML += '<div class="mcq-options">';
//             q.options.forEach((opt, j) => {
//                 qCard.innerHTML += `
//                     <label class="mcq-option">
//                         <input type="radio" name="q${i}" value="${j}" data-index="${i}">
//                         ${opt}
//                     </label>
//                 `;
//             });
//             qCard.innerHTML += '</div>';
//         }

//         container.appendChild(qCard);
//     });
// }

// function backToStudentDashboard() {
//     document.getElementById('testInterface').classList.remove('active');
//     document.getElementById('studentDashboard').classList.add('active');
//     currentTestId = null;
// }

// function submitAnswers() {
//     if (!confirm('Are you sure you want to submit? You cannot change your answers after submission.')) {
//         return;
//     }

//     const test = tests.find(t => t.id === currentTestId);
//     const answers = [];
//     let totalScore = 0;

//     test.questions.forEach((q, i) => {
//         if (q.type === 'text') {
//             const answerText = document.querySelector(`.student-answer[data-index="${i}"]`).value.trim().toLowerCase();
//             const matchedKeywords = q.keywords.filter(kw => answerText.includes(kw));
//             const score = matchedKeywords.length >= q.minKeywords ? q.marks : Math.floor((matchedKeywords.length / q.minKeywords) * q.marks);
            
//             totalScore += score;
            
//             let feedback = '';
//             if (matchedKeywords.length >= q.minKeywords) {
//                 feedback = '✅ Good answer! All required keywords found.';
//             } else {
//                 feedback = `⚠️ Partial credit. Found ${matchedKeywords.length}/${q.keywords.length} keywords. Required: ${q.minKeywords}`;
//             }

//             answers.push({
//                 type: 'text',
//                 answer: answerText,
//                 matchedKeywords: matchedKeywords,
//                 score: score,
//                 feedback: feedback
//             });
//         } else {
//             const selected = document.querySelector(`input[name="q${i}"]:checked`);
//             const selectedOption = selected ? parseInt(selected.value) : -1;
//             const score = selectedOption === q.correctAnswer ? q.marks : 0;
            
//             totalScore += score;
            
//             answers.push({
//                 type: 'mcq',
//                 selectedOption: selectedOption,
//                 score: score,
//                 feedback: selectedOption === q.correctAnswer ? '✅ Correct!' : '❌ Incorrect'
//             });
//         }
//     });

//     const submission = {
//         id: submissions.length + 1,
//         testId: currentTestId,
//         studentName: currentUser,
//         answers: answers,
//         score: totalScore,
//         submittedAt: new Date().toLocaleString()
//     };

//     submissions.push(submission);
    
//     alert(`Test submitted successfully! Your score: ${totalScore}/${test.totalMarks}`);
//     backToStudentDashboard();
//     loadMyResults();
// }

// function loadMyResults() {
//     const container = document.getElementById('myResultsList');
//     const mySubmissions = submissions.filter(s => s.studentName === currentUser);

//     if (mySubmissions.length === 0) {
//         container.innerHTML = '<p>You haven\'t taken any tests yet.</p>';
//         return;
//     }

//     container.innerHTML = '';
//     mySubmissions.forEach(sub => {
//         const test = tests.find(t => t.id === sub.testId);
//         const percentage = ((sub.score / test.totalMarks) * 100).toFixed(2);
//         const card = document.createElement('div');
//         card.className = 'result-card';
//         card.innerHTML = `
//             <h3>${test.title}</h3>
//             <p><strong>Subject:</strong> ${test.subject}</p>
//             <p><strong>Score:</strong> ${sub.score}/${test.totalMarks} (${percentage}%)</p>
//             <p><strong>Submitted:</strong> ${sub.submittedAt}</p>
//             <button class="btn btn-secondary" onclick="viewMySubmissionDetails(${sub.id})">View Detailed Results</button>
//         `;
//         container.appendChild(card);
//     });
// }

// function viewMySubmissionDetails(submissionId) {
//     const submission = submissions.find(s => s.id === submissionId);
//     if (!submission) return;

//     const test = tests.find(t => t.id === submission.testId);
//     const percentage = ((submission.score / test.totalMarks) * 100).toFixed(2);
    
//     let html = `<h3>${test.title} - Detailed Results</h3>`;
//     html += `<div class="score-display">
//         <h2>${submission.score}/${test.totalMarks}</h2>
//         <p>Percentage: ${percentage}%</p>
//         <p>${percentage >= 90 ? '🌟 Excellent!' : percentage >= 70 ? '👍 Good Job!' : percentage >= 50 ? '✅ Pass' : '📚 Keep Learning!'}</p>
//     </div>`;

//     submission.answers.forEach((ans, i) => {
//         const q = test.questions[i];
//         html += `<div class="result-card"><h4>Q${i+1}. ${q.question}</h4>`;
        
//         if (q.type === 'text') {
//             html += `<p><strong>Your Answer:</strong> ${ans.answer}</p>`;
//             html += `<p><strong>Correct Answer:</strong> ${q.answer}</p>`;
//             html += `<div class="keyword-display"><strong>Keyword Analysis:</strong><br>`;
//             q.keywords.forEach(kw => {
//                 const matched = ans.matchedKeywords.includes(kw);
//                 html += `<span class="keyword-tag ${matched ? 'matched' : 'unmatched'}">${kw} ${matched ? '✓' : '✗'}</span>`;
//             });
//             html += `</div>`;
//             html += `<p><strong>Keywords Matched:</strong> ${ans.matchedKeywords.length}/${q.keywords.length}</p>`;
//         } else {
//             html += `<p><strong>Your Answer:</strong> ${ans.selectedOption >= 0 ? q.options[ans.selectedOption] : 'Not answered'}</p>`;
//             html += `<p><strong>Correct Answer:</strong> ${q.options[q.correctAnswer]}</p>`;
//         }
        
//         html += `<div class="feedback-box">${ans.feedback}</div>`;
//         html += `<p><strong>Score:</strong> ${ans.score}/${q.marks}</p>`;
//         html += `</div>`;
//     });

//     const container = document.getElementById('myResultsList');
//     container.innerHTML = html + '<button class="btn btn-secondary" onclick="loadMyResults()">← Back to My Results</button>';
// }


// 333333
// Global Variables
let currentUser = null;
let currentRole = null;
let loginModalRole = null;
let questionCounter = 0;
let currentTestId = null;

// Navigation Functions
function showHome() {
    document.getElementById('homePage').style.display = 'flex';
    document.getElementById('aboutUsPage').classList.remove('active');
    document.getElementById('contactUsPage').classList.remove('active');
}

function showAboutUs() {
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('aboutUsPage').classList.add('active');
    document.getElementById('contactUsPage').classList.remove('active');
}

function showContactUs() {
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('aboutUsPage').classList.remove('active');
    document.getElementById('contactUsPage').classList.add('active');
}

// Modal & Login Functions
function openLoginModal(role) {
    loginModalRole = role;
    document.getElementById('modalTitle').textContent = role === 'teacher' ? 'Teacher Login' : 'Student Login';
    document.getElementById('loginModal').classList.add('active');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
}

async function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    if (!username || !password) {
        alert('Please enter username and password');
        return;
    }

    if (password === '123') {
        currentUser = username;
        currentRole = loginModalRole;
        closeLoginModal();
        document.getElementById('homePage').style.display = 'none';

        if (currentRole === 'teacher') {
            document.getElementById('teacherUsername').textContent = username;
            document.getElementById('teacherDashboard').classList.add('active');
            loadTeacherTests();
        } else {
            document.getElementById('studentUsername').textContent = username;
            document.getElementById('studentDashboard').classList.add('active');
            loadAvailableTests();
        }
    } else {
        alert('Invalid password! Use "123"');
    }
}

function logout() {
    location.reload(); 
}

// Tab Switching
function switchTab(role, tabName) {
    const tabs = document.querySelectorAll(`#${role}Dashboard .tab`);
    const contents = document.querySelectorAll(`#${role}Dashboard .tab-content`);
    
    tabs.forEach(tab => tab.classList.remove('active'));
    contents.forEach(content => content.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(`${role}-${tabName}`).classList.add('active');

    if (role === 'teacher' && tabName === 'manage') loadTeacherTests();
    if (role === 'student' && tabName === 'tests') loadAvailableTests();
}

// Teacher Functions: UI for Adding Questions
function addTextQuestion() {
    questionCounter++;
    const container = document.getElementById('questionsContainer');
    const div = document.createElement('div');
    div.className = 'question-card';
    div.innerHTML = `
        <h4>Text Question ${questionCounter}</h4>
        <div class="form-group">
            <label>Question</label>
            <input type="text" class="form-control question-text" placeholder="Enter question">
        </div>
        <div class="form-group">
            <label>Keywords (comma separated)</label>
            <input type="text" class="form-control question-keywords" placeholder="e.g. java, oops, class">
        </div>
        <div class="form-group">
            <label>Min Keywords Required</label>
            <input type="number" class="form-control min-keywords" value="2">
        </div>
        <div class="form-group">
            <label>Marks</label>
            <input type="number" class="form-control question-marks" value="10">
        </div>
        <button class="btn btn-danger" onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(div);
}

// --- BACKEND API CALL: Create Test ---
async function createTest() {
    const title = document.getElementById('testTitle').value.trim();
    const subject = document.getElementById('testSubject').value;
    const cards = document.querySelectorAll('#questionsContainer .question-card');

    if (!title || cards.length === 0) {
        alert('Please add title and at least one question');
        return;
    }

    const questions = Array.from(cards).map(card => ({
        type: 'text',
        question: card.querySelector('.question-text').value,
        keywords: card.querySelector('.question-keywords').value.split(',').map(k => k.trim()),
        minKeywords: parseInt(card.querySelector('.min-keywords').value),
        marks: parseInt(card.querySelector('.question-marks').value)
    }));

    try {
        const response = await fetch('http://localhost:3000/api/create-test', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: currentUser, title, subject, questions })
        });
        const data = await response.json();
        alert('Test Created Successfully! ID: ' + data.testId);
        document.getElementById('testTitle').value = '';
        document.getElementById('questionsContainer').innerHTML = '';
    } catch (err) {
        alert('Error connecting to server. Make sure node server is running.');
    }
}

// Student Functions: Load and Take Test
async function loadAvailableTests() {
    const container = document.getElementById('availableTestsList');
    try {
        const response = await fetch('http://localhost:3000/api/get-tests');
        const tests = await response.json();
        
        if (tests.length === 0) {
            container.innerHTML = '<p>No tests available.</p>';
            return;
        }

        container.innerHTML = tests.map(test => `
            <div class="test-card">
                <h3>${test.title}</h3>
                <p>Subject: ${test.subject}</p>
                <button class="btn" onclick="startTest(${test.id})">Start Test</button>
            </div>
        `).join('');
    } catch (err) {
        container.innerHTML = '<p>Server Error.</p>';
    }
}

async function startTest(testId) {
    currentTestId = testId;
    const response = await fetch('http://localhost:3000/api/get-tests');
    const tests = await response.json();
    const test = tests.find(t => t.id === testId);

    document.getElementById('studentDashboard').classList.remove('active');
    document.getElementById('testInterface').classList.add('active');
    document.getElementById('testTakingTitle').textContent = test.title;

    const container = document.getElementById('testQuestionsDisplay');
    container.innerHTML = test.questions.map((q, i) => `
        <div class="question-card">
            <h4>Q${i+1}. ${q.question} (${q.marks} Marks)</h4>
            <textarea class="form-control student-answer" data-index="${i}" rows="4" placeholder="Type answer..."></textarea>
        </div>
    `).join('');
}

// --- BACKEND API CALL: Submit Test ---
async function submitAnswers() {
    if (!confirm('Submit test?')) return;

    const inputs = document.querySelectorAll('.student-answer');
    const answers = Array.from(inputs).map(input => input.value);

    try {
        const response = await fetch('http://localhost:3000/api/submit-test', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                student_email: currentUser,
                test_id: currentTestId,
                answers: answers
            })
        });
        const result = await response.json();
        alert(`Auto-Checked Score: ${result.score}/${result.total}\n\nFeedback: ${result.feedback}`);
        backToStudentDashboard();
    } catch (err) {
        alert('Failed to submit.');
    }
}

function backToStudentDashboard() {
    document.getElementById('testInterface').classList.remove('active');
    document.getElementById('studentDashboard').classList.add('active');
    loadAvailableTests();
}

// Teacher Manage View
async function loadTeacherTests() {
    const container = document.getElementById('teacherTestsList');
    const response = await fetch('http://localhost:3000/api/get-tests');
    const tests = await response.json();
    const myTests = tests.filter(t => t.email === currentUser);
    
    container.innerHTML = myTests.map(t => `
        <div class="test-card">
            <h3>${t.title}</h3>
            <p>Questions: ${t.questions.length}</p>
        </div>
    `).join('') || '<p>No tests created.</p>';
}