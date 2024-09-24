import { Injectable } from '@nestjs/common';
import { RabbitmqConnectionService } from './rabbitmq-connection.service';


@Injectable()
export class RabbitmqConfigurerService {
    private connection: RabbitmqConnectionService;
    private config: configType;
    constructor(
        private rabbitmqConnectionService: RabbitmqConnectionService
    ) { 
        this.connection = this.rabbitmqConnectionService;
        this.config = this.connection.getConnectionConfiguration();
    }

    async configure() {
        await this.connection.exchange(this.config.fanoutExchange, 'fanout');
        await this.connection.exchange(this.config.directExchange, 'direct');

        await this.connection.queue(this.config.fanoutExchange, this.config.primaryQueue, "", { durable: true });
        await this.connection.queue(this.config.directExchange, this.config.retryQueue, this.config.retryBindingKey, { durable: true, deadLetterExchange: this.config.fanoutExchange, messageTtl: parseInt(this.config.retryQueueMessageTtl) });
    }
}
