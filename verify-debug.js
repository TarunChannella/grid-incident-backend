const { Client } = require('pg');
require('dotenv').config();

console.log('Environment SQL_URI:', process.env.SQL_URI);

// Explicit configuration to verify values
const config = {
    user: 'postgres',
    password: 'Tarun@1234567891011',
    host: 'db.ssorrldzcezsnhuymjzb.supabase.co',
    port: 5432,
    database: 'postgres',
    ssl: { rejectUnauthorized: false }
};

console.log('Testing with Explicit Config:');
console.log('Host:', config.host);
console.log('User:', config.user);

const client = new Client(config);

async function test() {
    try {
        await client.connect();
        console.log('SUCCESS: Connected using explicit config!');
        await client.end();
    } catch (e) {
        console.error('FAILURE: Explicit config connection failed.');
        console.error(e);
    }
}

test();
