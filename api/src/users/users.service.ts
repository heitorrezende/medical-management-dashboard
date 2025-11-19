import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { User } from './entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  private users: User[] = [];

  async register(registerDto: RegisterDto): Promise<User> {
    const existingUser = this.users.find(
      (user) => user.email === registerDto.email,
    );
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const newUser: User = {
      id: this.users.length + 1,
      email: registerDto.email,
      password: hashedPassword,
      role: registerDto.role,
    };
    this.users.push(newUser);
    return newUser;
  }

  async validateUser(loginDto: LoginDto): Promise<User | null> {
    const user = this.users.find((user) => user.email === loginDto.email);
    if (user && (await bcrypt.compare(loginDto.password, user.password))) {
      return user;
    }
    return null;
  }

  findById(id: number): User {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new Error(`User with ID ${id} not found`);
    }
    return user;
  }
}
