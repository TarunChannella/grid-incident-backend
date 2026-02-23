const supabase = require('../config/supabaseClient');

// Helper to check if error is actually an error
// Supabase returns null error on success, but sometimes returns error object with message
const handleSupabaseError = (error) => {
    if (error) throw new Error(error.message);
};

const createIncidentTable = async () => {
    // Supabase handles table creation via Dashboard usually.
    // We can't easily create tables via JS client without Service Role key and raw SQL, 
    // which effectively requires privileges we might not have in this context.
    // Assuming table exists or user creates it in Dashboard.
    console.log('Skipping simplified table creation check for Supabase Client usage.');
};

const getAllIncidents = async () => {
    const { data, error } = await supabase
        .from('incidents')
        .select('*')
        .order('created_at', { ascending: false });

    handleSupabaseError(error);
    return data;
};

const createIncident = async (incidentData) => {
    const {
        incidentId, reportedBy, role, location, region, voltageLevel,
        incidentType, severity, description, imageURL, status
    } = incidentData;

    const { data, error } = await supabase
        .from('incidents')
        .insert([
            {
                incident_id: incidentId,
                reported_by: reportedBy,
                role: role,
                latitude: location.lat,
                longitude: location.lng,
                region: region,
                voltage_level: voltageLevel,
                incident_type: incidentType,
                severity: severity,
                description: description,
                image_url: imageURL,
                status: status || 'Pending'
            }
        ])
        .select()
        .single();

    handleSupabaseError(error);
    return data;
};

const updateIncident = async (incidentId, updateData) => {
    const { status, assignedTo } = updateData;

    let updates = {
        updated_at: new Date().toISOString()
    };

    if (status) updates.status = status;
    if (assignedTo !== undefined) updates.assigned_to = assignedTo;

    if (status === 'Resolved') {
        updates.resolved_at = new Date().toISOString();
    } else if (status === 'Pending' || status === 'In Progress') {
        updates.resolved_at = null;
    }

    const { data, error } = await supabase
        .from('incidents')
        .update(updates)
        .eq('incident_id', incidentId)
        .select()
        .single();

    handleSupabaseError(error);
    return data;
};

const getAssignedIncidents = async (uid) => {
    const { data, error } = await supabase
        .from('incidents')
        .select('*')
        .eq('assigned_to', uid)
        .order('created_at', { ascending: false });

    handleSupabaseError(error);
    return data;
};

const deleteIncident = async (incidentId) => {
    const { data, error } = await supabase
        .from('incidents')
        .delete()
        .eq('incident_id', incidentId)
        .select()
        .single();

    handleSupabaseError(error);
    return data;
};

const deleteAllIncidents = async () => {
    const { data, error } = await supabase
        .from('incidents')
        .delete()
        .neq('incident_id', 'NON_EXISTENT_ID');

    handleSupabaseError(error);
    return data;
};

module.exports = {
    createIncidentTable,
    getAllIncidents,
    createIncident,
    updateIncident,
    getAssignedIncidents,
    deleteIncident,
    deleteAllIncidents
};
