import { Controller, Get } from '@nestjs/common';
import { AppHandler } from './app.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppHandler
  ) {}

  @Get()
  getApplicationInfo(): string {
    return this.appService.handle();
  }
}
