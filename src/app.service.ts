import { Injectable } from '@nestjs/common';

@Injectable()
//decorator do Neste.js
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
