const { Pool } = require('pg');
const dns = require('dns').promises;
require('dotenv').config();

let pool;

const createPool = async (hostOverride = null) => {
    const config = {
        user: process.env.PG_USER,
        password: process.env.PG_PASSWORD,
        host: hostOverride || process.env.PG_HOST,
        port: process.env.PG_PORT,
        database: process.env.PG_DATABASE,
        ssl: {
            rejectUnauthorized: false,
            servername: process.env.PG_HOST // SNI requires the original hostname
        }
    };
    return new Pool(config);
};

const connectDB = async () => {
    try {
        console.log(`Attempting connection to ${process.env.PG_HOST}...`);
        pool = await createPool();
        await pool.connect();
        console.log('✅ PostgreSQL Connected Successfully (Standard DNS)');
    } catch (err) {
        console.error(`❌ Standard connection failed: ${err.message}`);

        if (err.code === 'ENOTFOUND' || err.message.includes('getaddrinfo')) {
            console.log('⚠️ DNS resolution failed. Attempting to resolve via Google DNS (8.8.8.8)...');
            try {
                // Set DNS servers to Google's Public DNS
                dns.setServers(['8.8.8.8']);
                const addresses = await dns.resolve4(process.env.PG_HOST);

                if (addresses && addresses.length > 0) {
                    const resolvedIP = addresses[0];
                    console.log(`✅ Resolved ${process.env.PG_HOST} to ${resolvedIP}. Retrying connection...`);

                    pool = await createPool(resolvedIP);
                    await pool.connect();
                    console.log('✅ PostgreSQL Connected Successfully (via Resolved IP)');
                } else {
                    console.error('❌ Could not resolve IP using Google DNS.');
                }
            } catch (dnsErr) {
                console.error(`❌ Manual DNS resolution failed: ${dnsErr.message}`);
            }
        }
    }
};

// Wrapper to ensure pool is initialized before use
const getPool = () => {
    if (!pool) {
        // Fallback for immediate usage before connectDB finishes (though app usually awaits it)
        // This might throw if called too early, but better than silent failure.
        return new Pool({
            user: process.env.PG_USER,
            password: process.env.PG_PASSWORD,
            host: process.env.PG_HOST,
            port: process.env.PG_PORT,
            database: process.env.PG_DATABASE,
            ssl: { rejectUnauthorized: false }
        });
    }
    return pool;
};

// We export a proxy for the pool to handle the late initialization
const poolProxy = new Proxy({}, {
    get: (target, prop) => {
        const p = getPool();
        if (typeof p[prop] === 'function') {
            return p[prop].bind(p);
        }
        return p[prop];
    }
});

module.exports = { pool: poolProxy, connectDB };
