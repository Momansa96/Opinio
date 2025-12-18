import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        admin: {
            id: string;
            email: string;
        };
    }>;
    validateAdmin(userId: string): Promise<{
        id: string;
        email: string;
        createdAt: Date;
    } | null>;
}
