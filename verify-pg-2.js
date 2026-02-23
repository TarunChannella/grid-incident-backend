const { connectDB, pool } = require('./config/db');

async function test() {
    console.log('Testing connection to:', process.env.PG_HOST);
    try {
        const client = await pool.connect();
        console.log('Successfully acquired client!');
        const res = await client.query('SELECT NOW()');
        console.log('Query result:', res.rows[0]);
        client.release();
        process.exit(0);
    } catch (err) {
        console.error('Test Failed!');
        console.error('Error Code:', err.code);
        console.error('Error Message:', err.message);
        console.error('Full Error:', JSON.stringify(err, null, 2));
        process.exit(1);
    }
}

test();
