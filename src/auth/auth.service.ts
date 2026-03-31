import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { RegisterUserCommand } from './commands/register-user.command';

@Injectable()
export class AuthService {
  constructor(private commandBus: CommandBus) {}

  async register(email: string, password: string) {
    return this.commandBus.execute(
      new RegisterUserCommand(email, password),
    );
  }
}
