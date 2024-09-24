import { Command, CommandRunner, Option } from 'nest-commander';
import { ConsumerService } from '../rabbitmq/workers/consumer.service';
interface BasicCommandOptions {
    limit: string;
}

@Command({ name: 'consume-messages', description: 'consume messages' })
export class ConsumeMessages extends CommandRunner {
    constructor(
      private readonly consumerService: ConsumerService,
    ) {
        super()
    }

    async run(passedParam: string[], options?: BasicCommandOptions): Promise<void> {
        await this.consumerService.consumeMessage(options.limit);
    }

    @Option({
        flags: '-l, --limit <limit>',
        description: 'Limit option',
        defaultValue: '10',
    })
    parseLimit(val: string): string {
        return val;
    }

}