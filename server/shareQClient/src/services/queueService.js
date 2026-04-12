import supabase from '../config/supabase.js';

export const getNextAvailableTime = async (resourceId) => {
  const { data, error } = await supabase
    .from('bookings')
    .select('end_time')
    .eq('resource_id', resourceId)
    .eq('status', 'active')
    .order('end_time', { ascending: false })
    .limit(1)
    .single();

  if (error || !data) return null; // Machine is free now
  return data.end_time; // Return the timestamp when it will be free
};