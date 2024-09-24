import { Injectable } from "@nestjs/common";
import { InboxMessage } from "src/domain/inbox-message/inbox-message.entity";
import { DataSourceService } from "src/infrastructure/database/data-source";
import { DataSource, EntityManager, Repository } from "typeorm";

@Injectable()
export class InboxMessageRepository extends Repository<InboxMessage> {
    constructor(
        private dataSource: DataSource,
        private readonly dataSourceService: DataSourceService
    ) {
        super(InboxMessage, dataSource.createEntityManager());
    }

    async storeInboxMessage(outbox_message, transactionalEntityManager: EntityManager) {
        return await transactionalEntityManager.save(InboxMessage,outbox_message);
    }
    
    async getInboxMessageExists(message_id: string, handler_name: string) {
        try {
            let criteria = { message_id, handler_name};
            await this.dataSourceService.initializeDataSource();
            let data = await this.findOne({where: criteria});
            return data
        }
        catch(err) {
            console.log(err)
        }
        finally {
            await this.dataSourceService.destroyDataSource();
        }
    }
}