const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');

// @route   GET /api/incidents
// @desc    Get all incidents
// @access  Public (for now)
router.get('/', async (req, res) => {
    try {
        const incidents = await Incident.getAllIncidents();

        // Map back to frontend expected structure (snake_case to camelCase if needed, 
        // but frontend might expect location object. Let's reconstruct it.)
        const formattedIncidents = incidents.map(inc => ({
            ...inc,
            incidentId: inc.incident_id,
            reportedBy: inc.reported_by,
            voltageLevel: inc.voltage_level,
            incidentType: inc.incident_type,
            imageURL: inc.image_url,
            assignedTo: inc.assigned_to,
            resolvedAt: inc.resolved_at,
            createdAt: inc.created_at,
            updatedAt: inc.updated_at,
            location: {
                lat: inc.latitude,
                lng: inc.longitude
            }
        }));

        res.json(formattedIncidents);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   POST /api/incidents
// @desc    Report an incident
// @access  Public (for now)
router.post('/', async (req, res) => {
    const incidentData = {
        incidentId: 'INC-' + Date.now(), // Simple auto-gen ID
        reportedBy: req.body.reportedBy || 'Unknown Field Worker',
        role: req.body.role || 'Engineer',
        location: req.body.location || { lat: 0, lng: 0 }, // Expecting { lat, lng }
        region: req.body.region || 'Unknown Region',
        voltageLevel: req.body.voltageLevel || 'Low Voltage',
        incidentType: req.body.incidentType || 'General Issue',
        severity: req.body.severity || 'Medium',
        description: req.body.description || 'No description provided.',
        imageURL: req.body.imageURL || null,
        status: 'Pending'
    };

    try {
        const newIncident = await Incident.createIncident(incidentData);

        // Format response to match frontend expectations
        const formattedIncident = {
            ...newIncident,
            incidentId: newIncident.incident_id,
            reportedBy: newIncident.reported_by,
            voltageLevel: newIncident.voltage_level,
            incidentType: newIncident.incident_type,
            imageURL: newIncident.image_url,
            assignedTo: newIncident.assigned_to,
            resolvedAt: newIncident.resolved_at,
            createdAt: newIncident.created_at,
            updatedAt: newIncident.updated_at,
            location: {
                lat: newIncident.latitude,
                lng: newIncident.longitude
            }
        };

        res.status(201).json(formattedIncident);
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
});

// @route   PUT /api/incidents/:id
// @desc    Update incident status and assignment
// @access  Public (for now, Admin expected)
router.put('/:id', async (req, res) => {
    const { status, assignedTo } = req.body;
    try {
        const updatedIncident = await Incident.updateIncident(req.params.id, {
            status,
            assignedTo
        });

        // Format similarly to creation
        const formattedIncident = {
            ...updatedIncident,
            incidentId: updatedIncident.incident_id,
            reportedBy: updatedIncident.reported_by,
            voltageLevel: updatedIncident.voltage_level,
            incidentType: updatedIncident.incident_type,
            imageURL: updatedIncident.image_url,
            assignedTo: updatedIncident.assigned_to,
            resolvedAt: updatedIncident.resolved_at,
            createdAt: updatedIncident.created_at,
            updatedAt: updatedIncident.updated_at,
            location: {
                lat: updatedIncident.latitude,
                lng: updatedIncident.longitude
            }
        };

        res.json(formattedIncident);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to update incident' });
    }
});

// @route   GET /api/incidents/assigned/:uid
// @desc    Get incidents assigned to a specific user
// @access  Public (for now, Engineer expected)
router.get('/assigned/:uid', async (req, res) => {
    try {
        const incidents = await Incident.getAssignedIncidents(req.params.uid);

        const formattedIncidents = incidents.map(inc => ({
            ...inc,
            incidentId: inc.incident_id,
            reportedBy: inc.reported_by,
            voltageLevel: inc.voltage_level,
            incidentType: inc.incident_type,
            imageURL: inc.image_url,
            assignedTo: inc.assigned_to,
            resolvedAt: inc.resolved_at,
            createdAt: inc.created_at,
            updatedAt: inc.updated_at,
            location: {
                lat: inc.latitude,
                lng: inc.longitude
            }
        }));

        res.json(formattedIncidents);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   DELETE /api/incidents/:id
// @desc    Delete an incident completely
// @access  Public (for now, Admin expected)
router.delete('/:id', async (req, res) => {
    try {
        await Incident.deleteIncident(req.params.id);
        res.json({ message: 'Incident deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to delete incident' });
    }
});

// @route   DELETE /api/incidents
// @desc    Delete ALL incidents (Reset)
// @access  Admin
router.delete('/', async (req, res) => {
    try {
        await Incident.deleteAllIncidents();
        res.json({ message: 'All incidents deleted successfully (System Reset)' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to reset incidents' });
    }
});

module.exports = router;
