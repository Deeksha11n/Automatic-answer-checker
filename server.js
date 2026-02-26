const http = require('http');

// Temporary Memory Storage (Server restart hone par data clear ho jayega)
let tests = [];
let studentResults = [];

const server = http.createServer((req, res) => {
    // CORS Headers: Frontend se connection allow karne ke liye
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // --- API: Create Test ---
    if (req.url === '/api/create-test' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            const data = JSON.parse(body);
            const newTest = {
                id: tests.length + 1,
                ...data,
                createdAt: new Date().toLocaleString()
            };
            tests.push(newTest);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: "Test Created in Memory", testId: newTest.id }));
        });
    }

    // --- API: Submit & Auto-Check ---
    else if (req.url === '/api/submit-test' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            const data = JSON.parse(body); // { student_email, test_id, answers }
            const test = tests.find(t => t.id === parseInt(data.test_id));

            if (!test) {
                res.writeHead(404);
                res.end(JSON.stringify({ error: "Test not found" }));
                return;
            }

            let totalScore = 0;
            let maxMarks = 0;
            let feedbackArr = [];

            // Automatic Keyword Matching Logic
            test.questions.forEach((q, i) => {
                maxMarks += q.marks;
                const studentAns = (data.answers[i] || "").toLowerCase();

                if (q.type === 'text') {
                    const matched = q.keywords.filter(kw => studentAns.includes(kw.toLowerCase()));
                    const score = matched.length >= q.minKeywords ? q.marks : Math.floor((matched.length / q.minKeywords) * q.marks);
                    totalScore += score;
                    feedbackArr.push(`Q${i+1}: Found ${matched.length}/${q.keywords.length} keywords.`);
                } else {
                    if (parseInt(data.answers[i]) === q.correctAnswer) {
                        totalScore += q.marks;
                        feedbackArr.push(`Q${i+1}: Correct`);
                    } else {
                        feedbackArr.push(`Q${i+1}: Incorrect`);
                    }
                }
            });

            const resultEntry = {
                id: studentResults.length + 1,
                student_email: data.student_email,
                test_id: data.test_id,
                score: totalScore,
                total: maxMarks,
                feedback: feedbackArr.join(" | ")
            };
            studentResults.push(resultEntry);

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(resultEntry));
        });
    }

    // --- API: Get All Tests (Frontend load karne ke liye) ---
    else if (req.url === '/api/get-tests' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(tests));
    }

    else {
        res.writeHead(404);
        res.end("Not Found");
    }
});

server.listen(3000, () => {
    console.log("Backend Server Running on http://localhost:3000 (No Database)");
});