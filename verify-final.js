const { connectDB, pool } = require('./config/db');

async function test() {
    console.log('--- FINAL CONNECTION TEST ---');
    try {
        await connectDB();

        // Test a query
        const text = 'SELECT NOW() as now';
        const res = await pool.query(text);
        console.log('Database Time:', res.rows[0].now);

        console.log('--- TEST PASSED: SYSTEM READY ---');
        process.exit(0);
    } catch (err) {
        console.error('--- TEST FAILED ---');
        console.error(err);
        process.exit(1);
    }
}

test();
