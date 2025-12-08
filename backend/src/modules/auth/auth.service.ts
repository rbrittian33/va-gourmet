import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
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
  }

  async login(loginDto: LoginDto) {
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
  }

  private generateToken(userId: number, userType: string): string {
    const payload = { sub: userId, type: userType };
    return this.jwtService.sign(payload);
  }

  async validateUser(userId: number, userType: string) {
    if (userType === 'patient') {
      return this.prisma.patient.findUnique({ where: { id: userId } });
    } else if (userType === 'staff') {
      return this.prisma.staff.findUnique({ where: { id: userId } });
    }
    return null;
  }
}
