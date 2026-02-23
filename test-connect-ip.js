const dns = require('dns').promises;
const { Client } = require('pg');
require('dotenv').config();

async function test() {
    console.log('Testing DNS (IPv4 + IPv6)...');
    try {
        dns.setServers(['8.8.8.8']);
        const host = 'db.ssorrldzcezsnhuymjzb.supabase.co';

        console.log(`Resolving ${host}...`);

        let addresses = [];
        try {
            const v4 = await dns.resolve4(host);
            console.log('IPv4:', v4);
            addresses.push(...v4);
        } catch (e) { console.log('IPv4 failed:', e.message); }

        try {
            const v6 = await dns.resolve6(host);
            console.log('IPv6:', v6);
            addresses.push(...v6);
        } catch (e) { console.log('IPv6 failed:', e.message); }

        if (addresses.length === 0) {
            console.log('No addresses found.');
            return;
        }

        const ip = addresses[0];
        console.log(`Attempting connection to ${ip}...`);

        const client = new Client({
            user: process.env.PG_USER,
            password: process.env.PG_PASSWORD,
            host: ip, // Use resolved IP directly
            port: process.env.PG_PORT,
            database: process.env.PG_DATABASE,
            ssl: {
                rejectUnauthorized: false,
                servername: host
            },
            connectionTimeoutMillis: 5000
        });

        await client.connect();
        console.log('✅ SUCCESS: Connected to resolved IP!');
        await client.end();

    } catch (err) {
        console.error('Test Failed:', err);
    }
}

test();
