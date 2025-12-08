import { Injectable, UnauthorizedException, ConflictException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    try {
      // Check if patient ID already exists
      const existingPatient = await this.prisma.patient.findUnique({
        where: { patientId: registerDto.patientId },
      });

      if (existingPatient) {
        throw new ConflictException('Patient ID already exists');
      }

      // Check if email already exists (if provided)
      if (registerDto.email) {
        const existingEmail = await this.prisma.patient.findUnique({
          where: { email: registerDto.email },
        });

        if (existingEmail) {
          throw new ConflictException('Email already in use');
        }
      }

      const hashedPassword = await bcrypt.hash(registerDto.password, 10);

      const patient = await this.prisma.patient.create({
        data: {
          patientId: registerDto.patientId,
          email: registerDto.email,
          password: hashedPassword,
          firstName: registerDto.firstName,
          lastName: registerDto.lastName,
          roomNumber: registerDto.roomNumber,
        },
      });

      const token = this.generateToken(patient.id, 'patient');

      this.logger.log(`Patient registered: ${patient.patientId}`);

      return {
        access_token: token,
        user: {
          id: patient.id,
          patientId: patient.patientId,
          firstName: patient.firstName,
          lastName: patient.lastName,
          roomNumber: patient.roomNumber,
        },
      };
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      this.logger.error('Error during registration:', error.message);
      throw new UnauthorizedException('Registration failed');
    }
  }

  async login(loginDto: LoginDto) {
    try {
      const patient = await this.prisma.patient.findUnique({
        where: { patientId: loginDto.patientId },
      });

      if (!patient || !patient.password) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const isPasswordValid = await bcrypt.compare(loginDto.password, patient.password);
      if (!isPasswordValid) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const token = this.generateToken(patient.id, 'patient');

      this.logger.log(`Patient logged in: ${patient.patientId}`);

      return {
        access_token: token,
        user: {
          id: patient.id,
          patientId: patient.patientId,
          firstName: patient.firstName,
          lastName: patient.lastName,
          roomNumber: patient.roomNumber,
          maxCarbsPerMeal: patient.maxCarbsPerMeal,
          dietaryRestrictions: patient.dietaryRestrictions,
        },
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      this.logger.error('Error during login:', error.message);
      throw new UnauthorizedException('Login failed');
    }
  }

  private generateToken(userId: number, userType: string): string {
    const payload = { sub: userId, type: userType };
    return this.jwtService.sign(payload);
  }

  async validateUser(userId: number, userType: string) {
    try {
      if (userType === 'patient') {
        return await this.prisma.patient.findUnique({ where: { id: userId } });
      } else if (userType === 'staff') {
        return await this.prisma.staff.findUnique({ where: { id: userId } });
      }
      return null;
    } catch (error) {
      this.logger.error('Error validating user:', error.message);
      return null;
    }
  }
}
