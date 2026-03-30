import { Controller, Get, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';

@Controller()
export class AppController {
  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: any,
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
}
