import { Processor, Process } from '@nestjs/bull';
import type { Job } from 'bull';

@Processor('email')
export class EmailProcessor {
  @Process()
  async handleEmail(job: Job<{ email: string }>) {
    console.log('Обрабатываем задачу:', job.data);

    await new Promise<void>(resolve => setTimeout(resolve, 3000));

    console.log('Email отправлен для:', job.data.email);
    return { success: true };
  }
}
