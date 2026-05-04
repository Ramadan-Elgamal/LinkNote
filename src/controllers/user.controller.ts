import { Request, Response } from 'express';
import { createUser } from '../services/user.service';
import { registerSchema } from '../validations/user.validation';

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  try {
    // 1. Validate incoming request body
    const { error, value } = registerSchema.validate(req.body, { abortEarly: false });
    
    if (error) {
      // Format Joi errors into a clean array of messages
      const errorMessages = error.details.map(err => err.message);
      res.status(400).json({ status: 'error', messages: errorMessages });
      return;
    }

    const newUser = await createUser(value);

    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      data: newUser,
    });

  } catch (error: any) {
    if (error.name === 'ConflictError') {
      res.status(409).json({ status: 'error', message: error.message });
      return;
    }

    console.error('Registration Error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
