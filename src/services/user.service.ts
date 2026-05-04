import User, { IUser } from '../models/user.model';

export const createUser = async (userData : Partial<IUser>) => {
  const { name, password, email} = userData;
  
  //check if the email already used or not
  const existingEmail = await User.findOne({ email});
  if(existingEmail){
    const error = new Error("A user with this email already exists");
    error.name = "ConflictError";
    throw error;
  }
  
  //add the user to the database
  const user = new User({name,email,password});
  await user.save();
  
  //stipe the password before the data to the controller
  const userResponse = user.toObject();
  delete userResponse.password;
  
  return userResponse;
}