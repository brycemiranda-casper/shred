import mongoose from 'mongoose';

// This defines what a "Shred" customer looks like in your database
const UserSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, "Please provide a name"] 
  },
  email: { 
    type: String, 
    required: [true, "Please provide an email"], 
    unique: true // Prevents duplicate accounts
  },
  password: { 
    type: String, 
    required: [true, "Please provide a password"] 
  },
  // Useful for shipping gym apparel in India
  address: {
    city: String,
    pinCode: String, 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

// If the model already exists, use it; otherwise, create it.
const User = mongoose.models.User || mongoose.model("User", UserSchema);
export default User;