import supabase from '../config/supabase.js';

export const register = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Campus Domain Constraint
    if (!email.endsWith('@nitdelhi.ac.in')) {
      return res.status(403).json({ message: "Please use your institute email." });
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });



    if (error){
         if (error.message.toLowerCase().includes("User already registered")) {
            return res.status(409).json({ message: "Email already in use. Please log in or use a different email." });
        }
        throw error;
    }    
    res.status(201).json({ message: "Registration successful. Check your email!", data });
    } catch (err) {
    next(err);
    }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) return res.status(401).json({ message: "Invalid credentials" });

    // This data.session.access_token is what you'll use in Postman 'Bearer Token'
    res.status(200).json({ message: "Login successful", token: data.session.access_token, user: data.user });
  } catch (err) {
    next(err);
  }
};