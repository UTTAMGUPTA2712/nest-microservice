import { Module } from '@nestjs/common';
import { CreateUserController } from './create-user.controller';
import { CreateUserService } from './create-user.service';
import { UserRepository } from 'src/infrastructure/repositories/user/user.repository';
import { ClientModule } from 'src/infrastructure/message-bus/client.module';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MATH_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'],
        },
      },
    ]),
  ],
  controllers: [CreateUserController],
  providers: [CreateUserService, UserRepository],
  exports: [],
})
export class CreateUserModule { }
