const supabase = require('../config/supabaseClient');

const handleSupabaseError = (error) => {
    if (error) throw new Error(error.message);
};

const createUser = async (userData) => {
    const { uid, name, email, role, specialty, mobileNumber } = userData;

    const { data, error } = await supabase
        .from('users')
        .insert([{ uid, name, email, role, specialty, mobile_number: mobileNumber }])
        .select()
        .single();

    handleSupabaseError(error);
    return data;
};

const getEngineers = async () => {
    const { data, error } = await supabase
        .from('users')
        .select('uid, name, email, specialty')
        .eq('role', 'Engineer');

    handleSupabaseError(error);
    return data;
};

module.exports = {
    createUser,
    getEngineers
};
