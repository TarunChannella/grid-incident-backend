const { Client } = require('pg');

const regions = [
    'aws-0-ap-south-1.pooler.supabase.com',
    'aws-0-ap-southeast-1.pooler.supabase.com',
    'aws-0-us-east-1.pooler.supabase.com',
    'aws-0-eu-central-1.pooler.supabase.com',
    'aws-0-eu-west-1.pooler.supabase.com',
    'aws-0-us-west-1.pooler.supabase.com'
];

const user = 'postgres.ssorrldzcezsnhuymjzb';
const password = 'Tarun@1234567891011';
const database = 'postgres';
const port = 6543;

async function checkRegion(host) {
    console.log(`Checking region host: ${host}...`);
    const client = new Client({
        user,
        password,
        host,
        database,
        port,
        ssl: { rejectUnauthorized: false },
        connectionTimeoutMillis: 5000
    });

    try {
        await client.connect();
        console.log(`✅ SUCCESS: Connected to ${host}`);
        await client.end();
        return host;
    } catch (err) {
        let msg = err.message;
        if (err.code) msg += ` (Code: ${err.code})`;
        console.log(`❌ FAILED: ${host} - ${msg}`);
        return null;
    }
}

async function scan() {
    console.log('Starting Region Scan...');
    for (const region of regions) {
        const result = await checkRegion(region);
        if (result) {
            console.log('\n!!! FOUND CORRECT REGION !!!');
            console.log(`Host: ${result}`);
            process.exit(0);
        }
    }
    console.log('\nAll regions failed.');
    process.exit(1);
}

scan();
