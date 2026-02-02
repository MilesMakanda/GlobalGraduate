
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

const envLocalPath = path.join(process.cwd(), '.env.local');
const envContent = fs.readFileSync(envLocalPath, 'utf8');

const dbConfig = {};
envContent.split('\n').forEach(line => {
    if (line.startsWith('DB_')) {
        const [key, value] = line.split('=');
        if (key === 'DB_USER') dbConfig.user = value.trim();
        if (key === 'DB_PASSWORD') dbConfig.password = value.trim();
        if (key === 'DB_HOST') dbConfig.host = value.trim();
        if (key === 'DB_PORT') dbConfig.port = parseInt(value.trim());
        if (key === 'DB_NAME') dbConfig.database = value.trim();
    }
});

const pool = new Pool(dbConfig);

async function checkUser() {
    try {
        const email = 'chipo.ndlela@example.com';
        const res = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        
        if (res.rows.length > 0) {
            console.log('User found:', res.rows[0]);
            const studentRes = await pool.query('SELECT * FROM students WHERE user_id = $1', [res.rows[0].id]);
            if (studentRes.rows.length > 0) {
                console.log('Student record found:', studentRes.rows[0]);
            } else {
                console.log('User exists but no student record.');
            }
        } else {
            console.log('User not found.');
        }
    } catch (err) {
        console.error('Error:', err);
    } finally {
        await pool.end();
    }
}

checkUser();
