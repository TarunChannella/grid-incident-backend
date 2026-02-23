const { Client } = require('pg');

const region = 'aws-0-ap-south-1.pooler.supabase.com'; // Focusing on likely region
const user = 'postgres.ssorrldzcezsnhuymjzb';
const user_noprefix = 'postgres';

const passwords = [
    'Tarun@1234567891011',
    '[Tarun@1234567891011]',
    '12345678910',
    'postgres'
];

async function check(pass) {
    console.log(`Checking password: "${pass}" on ${region}...`);
    const client = new Client({
        user,
        password: pass,
        host: region,
        database: 'postgres',
        port: 6543,
        ssl: { rejectUnauthorized: false },
        connectionTimeoutMillis: 5000
    });

    try {
        await client.connect();
        console.log(`✅ SUCCESS: Password is "${pass}"`);
        await client.end();
        return pass;
    } catch (err) {
        console.log(`❌ FAILED: "${pass}" - ${err.message}`);
        return null;
    }
}

async function scan() {
    console.log('Starting Password Scan...');
    for (const p of passwords) {
        const result = await check(p);
        if (result) {
            console.log('\n!!! FOUND CORRECT PASSWORD !!!');
            process.exit(0);
        }
    }
    console.log('\nAll passwords failed.');
    process.exit(1);
}

scan();
