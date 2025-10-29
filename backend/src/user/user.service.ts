import {
  Injectable,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { RegisterUserDto } from './dto/register-user.dto';

// In-memory storage (in production, use a database)
interface User {
  id: number;
  email: string;
  password: string;
  createdAt: string;
}

@Injectable()
export class UserService {
  private users: User[] = [];

  async register(registerUserDto: RegisterUserDto) {
    const { email, password } = registerUserDto;

    // Check if user already exists
    const existingUser = this.users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase(),
    );

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Create new user (in production, hash the password with bcrypt!)
    const newUser: User = {
      id: this.users.length + 1,
      email: email.toLowerCase(),
      password: password, // In production, use bcrypt to hash this!
      createdAt: new Date().toISOString(),
    };

    this.users.push(newUser);

    // Return success response (don't send password back)
    return {
      success: true,
      message: 'User registered successfully',
      data: {
        id: newUser.id,
        email: newUser.email,
        createdAt: newUser.createdAt,
      },
    };
  }

  // Helper method to get all users (for debugging)
  getAllUsers() {
    return this.users.map(({ password, ...user }) => user);
  }
}
