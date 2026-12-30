import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }


  // 1 min = 60sec = 60sec x 1000ms = 60000ms
  @Get()
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  getHello(): string {
    return `This is a rate limit route!`;
  }
}
