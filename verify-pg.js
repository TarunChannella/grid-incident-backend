const { connectDB } = require('./config/db');
const Incident = require('./models/Incident');

async function test() {
    try {
        console.log('Testing Database Connection...');
        await connectDB();

        console.log('Testing Table Creation...');
        await Incident.createIncidentTable();

        console.log('Testing Fetch Incidents...');
        const incidents = await Incident.getAllIncidents();
        console.log('Incidents fetched successfully. Coount:', incidents.length);

        console.log('VERIFICATION SUCCESSFUL');
        process.exit(0);
    } catch (e) {
        console.error('VERIFICATION FAILED:', e);
        process.exit(1);
    }
}

test();
