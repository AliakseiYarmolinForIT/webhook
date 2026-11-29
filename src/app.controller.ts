import { Controller, Get, Post, Body, Headers, HttpCode } from '@nestjs/common';

@Controller()
export class AppController {
  constructor() {}

  @Get('health')
  health(): { status: 'OK' } {
    console.log('Health OK');
    return { status: 'OK' };
  }

  @HttpCode(200)
  @Post('webhook')
  webhook(@Body() body: any, @Headers() headers: any): void {
    console.log('New incoming webhook');
    console.log('Headers:', headers);
    console.log('Body:', body);
  }
}
