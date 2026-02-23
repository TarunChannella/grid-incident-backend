const dns = require('dns').promises;

async function test() {
    console.log('Testing Node DNS API...');
    try {
        console.log('Setting DNS servers to 8.8.8.8');
        dns.setServers(['8.8.8.8']);

        const host = 'db.ssorrldzcezsnhuymjzb.supabase.co';
        console.log(`Resolving ${host}...`);

        const addresses = await dns.resolve4(host);
        console.log('Resolved IPs:', addresses);
    } catch (err) {
        console.error('DNS API Failed:', err);
    }
}

test();
