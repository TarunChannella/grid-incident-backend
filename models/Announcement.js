const supabase = require('../config/supabaseClient');

const handleSupabaseError = (error) => {
    if (error) throw new Error(error.message);
};

const createAnnouncement = async (announcementData) => {
    const { title, message, authorName, authorRole, mediaUrl } = announcementData;

    const { data, error } = await supabase
        .from('announcements')
        .insert([{
            title: title || 'New Announcement',
            message: message,
            author_name: authorName,
            author_role: authorRole || 'Admin',
            media_url: mediaUrl,
            // created_at is automatic in Supabase tables usually, defaults to now()
        }])
        .select()
        .single();

    handleSupabaseError(error);
    return data;
};

const getRecentAnnouncements = async () => {
    const { data, error } = await supabase
        .from('announcements')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

    handleSupabaseError(error);
    return data;
};

module.exports = {
    createAnnouncement,
    getRecentAnnouncements
};
