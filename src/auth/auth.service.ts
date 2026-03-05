import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  register(email: string, _password: string) {
    return { message: 'registered', email };
  }
}
