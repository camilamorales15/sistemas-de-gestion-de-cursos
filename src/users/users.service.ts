import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async create(userData: { email: string; password: string; name: string }) {
    const existingUser = await this.findByEmail(userData.email);
    if (existingUser) {
      throw new ConflictException('El usuario ya existe');
    }
    return this.prisma.user.create({
      data: userData,
      select: { id: true, email: true, name: true, role: true, createdAt: true },
    });
  }
}
