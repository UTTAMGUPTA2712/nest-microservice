import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppHandler } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from 'ormconfig';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CreateUserModule } from './features/user/create-user/create-user.module';
import { ClientsModule, Transport } from '@nestjs/microservices';
// import { ClientModule } from './infrastructure/message-bus/client.module';
// import { ClientsModule, Transport } from '@nestjs/microservices';
// import { RabbitmqConfigService } from './infrastructure/message-bus/rabbitmq/config/rabbitmq-config.service';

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
    CreateUserModule,
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) =>
        dataSourceOptions(configService),
      inject: [ConfigService],
    }),
  ],
  controllers: [AppController],
  providers: [AppHandler],
})
export class AppModule {}
