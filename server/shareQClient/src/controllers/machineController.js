import supabase from '../config/supabase.js';

export const getAllMachines = async (req, res) => {
  const { data, error } = await supabase
    .from('resources')
    .select('*');

  if (error) return res.status(500).json({ error: error.message });
  return res.status(200).json(data);
};