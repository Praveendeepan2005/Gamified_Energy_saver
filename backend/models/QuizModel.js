const db = require('../config/database');

class QuizModel {
    static getAllAvailableForFamily(familyId) {
        return new Promise((resolve, reject) => {
            db.all(
                `SELECT q.* FROM quizzes q 
         LEFT JOIN quiz_completions qc ON q.id = qc.quiz_id AND qc.family_id = ?
         WHERE qc.id IS NULL`,
                [familyId],
                (err, rows) => {
                    if (err) reject(err);
                    else resolve(rows);
                }
            );
        });
    }

    static getQuestions(quizId) {
        return new Promise((resolve, reject) => {
            db.all(
                `SELECT * FROM quiz_questions WHERE quiz_id = ?`,
                [quizId],
                (err, rows) => {
                    if (err) reject(err);
                    else resolve(rows);
                }
            );
        });
    }

    static submitCompletion(familyId, quizId, score, badge) {
        return new Promise((resolve, reject) => {
            db.run(
                `INSERT INTO quiz_completions (family_id, quiz_id, score, earned_badge) 
         VALUES (?, ?, ?, ?)`,
                [familyId, quizId, score, badge],
                function (err) {
                    if (err) reject(err);
                    else resolve({ id: this.lastID });
                }
            );
        });
    }

    static seedInitialData() {
        const quizzes = [
            {
                title: "Energy Efficiency 101",
                description: "Test your basic knowledge of energy-saving practices.",
                points: 100,
                questions: [
                    {
                        text: "Which of these light bulbs is most energy-efficient?",
                        a: "Incandescent bulb",
                        b: "CFL bulb",
                        c: "Halogen bulb",
                        d: "LED bulb",
                        correct: "D",
                        feedback: "LEDs use up to 90% less energy and last 25 times longer than incandescent bulbs."
                    },
                    {
                        text: "Setting your refrigerator to which temperature is most efficient?",
                        a: "0°C (32°F)",
                        b: "3-5°C (37-41°F)",
                        c: "-5°C (23°F)",
                        d: "10°C (50°F)",
                        correct: "B",
                        feedback: "For safety and efficiency, 3-5°C for the fridge and -18°C for the freezer IS optimal."
                    }
                ]
            }
        ];

        db.serialize(() => {
            quizzes.forEach(q => {
                db.get("SELECT id FROM quizzes WHERE title = ?", [q.title], (err, row) => {
                    if (!row) {
                        db.run("INSERT INTO quizzes (title, description, points_reward) VALUES (?, ?, ?)",
                            [q.title, q.description, q.points], function () {
                                const quizId = this.lastID;
                                q.questions.forEach(ques => {
                                    db.run(`INSERT INTO quiz_questions (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option, feedback) 
                  VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                                        [quizId, ques.text, ques.a, ques.b, ques.c, ques.d, ques.correct, ques.feedback]);
                                });
                            });
                    }
                });
            });
        });
    }
}

module.exports = QuizModel;
