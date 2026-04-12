import supabase from '../config/supabase.js';
import { calculateEndTime } from '../utils/dateHelper.js'; // Import the helper

export const createBooking = async (req, res, next) => {
  try {
    const { resource_id, user_id, duration_minutes } = req.body;

    if(!resource_id || !user_id || !duration_minutes){
      return res.status(400).json({message: "Missing required field!"});
    }

    // Use the helper to get the end time based on the duration
    const startTime = new Date().toISOString();
    const endTime = calculateEndTime(duration_minutes);

    // Check if machine is available
    const { data: machine } = await supabase
      .from('resources')
      .select('is_available')
      .eq('id', resource_id)
      .single();

    //check if the machine exists.
    if (!machine) {
      return res.status(404).json({message: "Resource not found, Please check the ID."});
    }

    if (!machine?.is_available) {
      return res.status(400).json({ message: "Resource is currently occupied." });
    }

    // Create the booking record
    const { data, error } = await supabase
      .from('bookings')
      .insert([{ 
        resource_id, 
        user_id, 
        start_time: startTime, 
        end_time: endTime, 
        status: 'active' 
      }]);

    if (error) throw error;

    // Mark machine as busy
    await supabase.from('resources').update({ is_available: false }).eq('id', resource_id);

    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err); // Pass error to your errorHandler middleware
  }
};