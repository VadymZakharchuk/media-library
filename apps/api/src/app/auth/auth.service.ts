import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { User as UserSchema } from '../prisma/models/user.model';
import { LoginResponse } from './dto/login.response';
import * as bcrypt from 'bcrypt';
import { CreateUserInput } from '../users/dto/create-user.input';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<UserSchema> {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Користувача не знайдено');
    }

    const isPasswordValid = await bcrypt.compare(pass, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Невірний пароль');
    }

    const { password, ...result } = user;
    return result as UserSchema;
  }

  async login(user: UserSchema): Promise<LoginResponse> {
    const payload = { email: user.email, sub: user.id };

    return {
      accessToken: this.jwtService.sign(payload),
      user: user,
    };
  }
  async register(data: CreateUserInput): Promise<LoginResponse> {
    const existingUser = await this.usersService.findByEmail(data.email);
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const createdUser = await this.usersService.create(data);

    const newUser = {
      ...createdUser,
      name: createdUser.name ?? undefined,
    };

    return this.login(newUser);
  }
}
