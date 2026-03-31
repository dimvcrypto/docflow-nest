import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaModule } from '../prisma/prisma.module';
import { RegisterUserHandler } from './commands/register-user.handler';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    PrismaModule,
    CqrsModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, RegisterUserHandler, JwtStrategy],
  exports: [JwtStrategy, PassportModule],
})
export class AuthModule {}
