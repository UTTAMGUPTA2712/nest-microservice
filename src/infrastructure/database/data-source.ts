import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class DataSourceService {
    constructor(private readonly dataSource: DataSource) {}

    async initializeDataSource() {
        try {
            await this.dataSource.initialize();
            console.log('Data source initialized');
        } catch (error) {
            console.error('Error initializing data source:', error);
            throw error;
        }
    }

    async destroyDataSource() {
        try {
            await this.dataSource.destroy();
            console.log('Data source destroyed');
        } catch (error) {
            console.error('Error destroying data source:', error);
            throw error;
        }
    }
}
