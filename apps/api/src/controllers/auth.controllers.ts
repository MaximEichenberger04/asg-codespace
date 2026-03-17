import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { PlatformUser } from "@enterprise-commerce/core/platform/types"
import { createUser } from "../models/User"

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;
  const newUser: PlatformUser = {
    id: null,
    email,
    password
  };

  try {
    const createdUser = await createUser(newUser);
    if (createdUser) {
      res.status(201).json({ user: createdUser });
    } else {
      res.status(400).json({ message: 'Failed to create user' });
    }
  } catch (error: any) {
    console.error(error);
    if (error.message && error.message.includes('UNIQUE constraint failed')) {
      res.status(409).json({ message: 'Email already in use' });
    } else {
      res.status(500).json({ message: 'Internal server error: ' + error.message });
    }
  }
};