import initSqlJs from 'sql.js';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'interview.db');

let db;

// Initialize database
const initDb = async () => {
    const SQL = await initSqlJs();

    // Try to load existing database
    if (fs.existsSync(DB_PATH)) {
        const buffer = fs.readFileSync(DB_PATH);
        db = new SQL.Database(buffer);
    } else {
        db = new SQL.Database();
    }

    // Initialize database schema
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        name TEXT NOT NULL,
        createdAt TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS interviews (
        id TEXT PRIMARY KEY,
        userId TEXT NOT NULL,
        position TEXT NOT NULL,
        description TEXT NOT NULL,
        experience INTEGER NOT NULL,
        techStack TEXT NOT NULL,
        questions TEXT NOT NULL,
        createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
        updatedAt TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (userId) REFERENCES users(id)
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS user_answers (
        id TEXT PRIMARY KEY,
        mockIdRef TEXT NOT NULL,
        userId TEXT NOT NULL,
        question TEXT NOT NULL,
        correct_ans TEXT NOT NULL,
        user_ans TEXT NOT NULL,
        feedback TEXT NOT NULL,
        rating INTEGER NOT NULL,
        createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (mockIdRef) REFERENCES interviews(id),
        FOREIGN KEY (userId) REFERENCES users(id)
      )
    `);

    saveDb();
    return db;
};

// Save database to file
const saveDb = () => {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_PATH, buffer);
};

// User functions
export const createUser = (email, password, name) => {
    const id = uuidv4();
    db.run('INSERT INTO users (id, email, password, name) VALUES (?, ?, ?, ?)', [id, email, password, name]);
    saveDb();
    return { id, email, name };
};

export const getUserByEmail = (email) => {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    stmt.bind([email]);
    if (stmt.step()) {
        const row = stmt.getAsObject();
        stmt.free();
        return row;
    }
    stmt.free();
    return null;
};

export const getUserById = (id) => {
    const stmt = db.prepare('SELECT id, email, name FROM users WHERE id = ?');
    stmt.bind([id]);
    if (stmt.step()) {
        const row = stmt.getAsObject();
        stmt.free();
        return row;
    }
    stmt.free();
    return null;
};

// Interview functions
export const createInterview = (userId, position, description, experience, techStack, questions) => {
    const id = uuidv4();
    db.run(
        'INSERT INTO interviews (id, userId, position, description, experience, techStack, questions) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [id, userId, position, description, experience, techStack, JSON.stringify(questions)]
    );
    saveDb();
    return { id, userId, position, description, experience, techStack, questions };
};

export const getInterviewsByUserId = (userId) => {
    const stmt = db.prepare('SELECT * FROM interviews WHERE userId = ? ORDER BY createdAt DESC');
    stmt.bind([userId]);
    const interviews = [];
    while (stmt.step()) {
        const row = stmt.getAsObject();
        row.questions = JSON.parse(row.questions);
        interviews.push(row);
    }
    stmt.free();
    return interviews;
};

export const getInterviewById = (id) => {
    const stmt = db.prepare('SELECT * FROM interviews WHERE id = ?');
    stmt.bind([id]);
    if (stmt.step()) {
        const row = stmt.getAsObject();
        stmt.free();
        row.questions = JSON.parse(row.questions);
        return row;
    }
    stmt.free();
    return null;
};

export const updateInterview = (id, position, description, experience, techStack, questions) => {
    db.run(
        'UPDATE interviews SET position = ?, description = ?, experience = ?, techStack = ?, questions = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
        [position, description, experience, techStack, JSON.stringify(questions), id]
    );
    saveDb();
    return getInterviewById(id);
};

export const deleteInterview = (id) => {
    // Delete related answers first
    db.run('DELETE FROM user_answers WHERE mockIdRef = ?', [id]);
    // Then delete the interview
    db.run('DELETE FROM interviews WHERE id = ?', [id]);
    saveDb();
    return { changes: 1 };
};

// User Answer functions
export const createUserAnswer = (mockIdRef, userId, question, correct_ans, user_ans, feedback, rating) => {
    const id = uuidv4();
    db.run(
        'INSERT INTO user_answers (id, mockIdRef, userId, question, correct_ans, user_ans, feedback, rating) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [id, mockIdRef, userId, question, correct_ans, user_ans, feedback, rating]
    );
    saveDb();
    return { id, mockIdRef, userId, question, correct_ans, user_ans, feedback, rating };
};

export const getUserAnswersByInterviewId = (mockIdRef, userId) => {
    const stmt = db.prepare('SELECT * FROM user_answers WHERE mockIdRef = ? AND userId = ?');
    stmt.bind([mockIdRef, userId]);
    const answers = [];
    while (stmt.step()) {
        answers.push(stmt.getAsObject());
    }
    stmt.free();
    return answers;
};

export const checkAnswerExists = (userId, question) => {
    const stmt = db.prepare('SELECT * FROM user_answers WHERE userId = ? AND question = ?');
    stmt.bind([userId, question]);
    if (stmt.step()) {
        const row = stmt.getAsObject();
        stmt.free();
        return row;
    }
    stmt.free();
    return null;
};

export { initDb };
export default { initDb };
