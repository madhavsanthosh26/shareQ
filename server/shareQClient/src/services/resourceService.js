import supabase from '../config/supabase.js';

export const checkAvailability = async (resourceId) => {
  const { data, error } = await supabase
    .from('bookings')
    .select('end_time')
    .eq('resource_id', resourceId)
    .eq('status', 'active')
    .single();

  if (error || !data) return { isAvailable: true };

  // If there is an active booking, return when it ends
  return { 
    isAvailable: false, 
    availableAt: data.end_time 
  };
};