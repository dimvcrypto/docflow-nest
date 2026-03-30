import { Controller, Get, Post, Body, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';

@Controller()
export class AppController {
  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: any,
    @InjectQueue('email') private emailQueue: Queue,
  ) {}

  @Get()
  getHello(): string {
    return 'Hello World!';
  }

  @Get('heavy')
  async heavyEndpoint() {
    const cacheKey = 'heavy_result';

    const cached = await this.cacheManager.get(cacheKey);
    if (cached) {
      return { source: 'cache', data: cached };
    }

    await new Promise<void>(resolve => setTimeout(resolve, 2000));
    const result = { value: 'expensive data', timestamp: Date.now() };

    await this.cacheManager.set(cacheKey, result, 30000);

    return { source: 'database', data: result };
  }

  @Post('send-email')
  async sendEmail(@Body() body: { email: string }) {
    // Добавляем задачу в очередь — метод возвращает сразу,
    // не ждёт пока EmailProcessor обработает задачу
    await this.emailQueue.add({ email: body.email });
    return { message: 'Задача добавлена в очередь', email: body.email };
  }
}
