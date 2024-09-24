import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { RabbitmqConfigService } from './infrastructure/message-bus/rabbitmq/config/rabbitmq-config.service';
import { ConfigService } from '@nestjs/config';

async function bootstrap(prefetchCount: number = 10) {
  const rabbitmqConfigService = new RabbitmqConfigService(new ConfigService());
  await rabbitmqConfigService.validateConfig();
  const config = rabbitmqConfigService.getConfig();
  const app = await NestFactory.create(AppModule);
  app.connectMicroservice(
    {
      // const app = await NestFactory.createMicroservice(
      //   AppModule,
      //   {
      transport: Transport.RMQ,
      options: {
        urls: ['amqp://localhost:5672/'],
        queue: 'abcdes',
        queueOptions: {
          durable: false,
        },
        exchange: {
          name: 'eventbus', // put the name of the exchange
          type: 'fanout', // the exchange type
          echangeOpts: {
            durable: false,
          },
        },
        prefetchCount: 1,
      },
    },
    // {
    //   transport: Transport.RMQ,
    //   options: {
    //     urls: [rabbitmqConfigService.getConnectionString()],
    //     queue: config.primaryQueue,
    //     queueOptions: {
    //       durable: true,
    //     },
    //     prefetchCount,
    //     socketOptions: {
    //       reconnectTimeInSeconds: 5,
    //       heartbeatIntervalInSeconds: config.heartbeatInterval,
    //     },
    //   },
    // },
  );
  app.useGlobalFilters();
  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  // Microservices message broker
  app.useLogger;
  app.startAllMicroservices();
  // console.log('app: ', app.useLogger);
  await app.listen('8080');
}

bootstrap();
