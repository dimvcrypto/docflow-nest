import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaModule } from '../prisma/prisma.module';
import { RegisterUserHandler } from './commands/register-user.handler';

@Module({
  imports: [PrismaModule, CqrsModule],
  controllers: [AuthController],
  providers: [AuthService, RegisterUserHandler],
})
export class AuthModule {}
