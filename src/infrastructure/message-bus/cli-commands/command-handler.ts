import { RabbitmqModule } from '../rabbitmq.module';
import { CommandFactory } from 'nest-commander';

async function bootstrap() {
  await CommandFactory.run(RabbitmqModule, ['warn', 'error']);
  // process.exit(0);
}

bootstrap();
