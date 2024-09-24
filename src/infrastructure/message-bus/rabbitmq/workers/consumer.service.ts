import { Injectable } from "@nestjs/common";
import { InboxMessageHandler } from "../../inbox-message-handler.service";
import * as amqp from 'amqplib';
import { dataSource } from "ormconfig";
import { RabbitmqConnectionService } from "../config/rabbitmq-connection.service";
import { RabbitmqConfigurerService } from "../config/rabbitmq-configurer.service";

@Injectable()
export class ConsumerService {
    private connection: RabbitmqConnectionService;
    private config: any;
    private channel: amqp.Channel;
    private signatureTypes: string[];
    private prefetchLimit: string;
    constructor(
        private readonly rabbitmqConfigurerService: RabbitmqConfigurerService,
        private readonly rabbitmqConnectionService: RabbitmqConnectionService,
        private readonly messageHandler: InboxMessageHandler,
    ) {
        this.connection = this.rabbitmqConnectionService;
        this.config = this.connection.getConnectionConfiguration();
        this.prefetchLimit = this.config.consumeMessageLimit;
        this.signatureTypes = this.messageHandler.getSignatureType();
    }

    async consumeMessage(limit: string) {
        await this.connection.connect();
        await this.rabbitmqConfigurerService.configure();
        await this.consume(limit)
    }

    async consume(limit: string) {
        this.channel = this.connection.getChannel();
        this.channel?.prefetch(parseInt(limit || this.prefetchLimit));
        await this.startConsuming();
        console.log(`Waiting for messages in ${this.config.primaryQueue}...`);
    }

    hasBeenRedeliveredTooMuch(redeliveryCount) {
        return (parseInt(redeliveryCount) >= parseInt(this.config.delayedRetriesNumber));
    }

    async handleError(message, error, redeliveryCount) {
        if (this.hasBeenRedeliveredTooMuch(redeliveryCount)) await this.connection.deadLetter(message, error);
        else await this.connection.retry(message, error);
    }

    async startConsuming() {
        await this.channel.consume(this.config.primaryQueue, async (message) => {
            if (message === null) return;

            console.log("\n\n================= NEW MESSAGE CONSUMING AT", new Date(), "=================");

            const redeliveryCount = message.properties.headers['redelivery_count'] || 0;
            const type = message?.properties?.type || message?.properties?.headers?.type;

            console.log('INFO Received message:', type, "|", 'Message redelivery count:', redeliveryCount);

            if (!message.properties?.messageId) {
                console.log('INFO Message ignored: Message does not have a messageId.');
                this?.channel.ack(message);
                return;
            }
            if (!type || !this.signatureTypes.includes(type)) {
                console.log("INFO Message ignored: No available handler found or missing message type property.");
                this?.channel.ack(message);
                return;
            }

            try {
                await this.messageHandler.handleMessage(message, parseInt(this.config.immediateRetriesNumber));             
            } catch (error) {
                await this.handleError(message, error, redeliveryCount);
            } finally {
                 await this?.channel.ack(message);
            }
        },{noack:false, durable:false , heartbeat:600});
    }
}