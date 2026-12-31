import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { Throttle } from '@nestjs/throttler';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }


  // 1 min = 60sec = 60sec x 1000ms = 60000ms
  @Get()
  getHello(): string {
    return `Hello World!`;
  }


  @Get('throttler')
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  getRate(): string {
    return `This is a rate limit route!`;
  }



}
