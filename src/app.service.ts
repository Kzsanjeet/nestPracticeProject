import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class AppService {
  constructor(@InjectConnection() private readonly connection: Connection) {}
  onModuleInit() {
    if (this.connection.readyState === 1) {
      console.log('MongoDB is connected!');
    } else {
      console.log('MongoDB is NOT connected!');
    }
  }
  getHello(): string {
    return 'Hello World!';
  }
}
