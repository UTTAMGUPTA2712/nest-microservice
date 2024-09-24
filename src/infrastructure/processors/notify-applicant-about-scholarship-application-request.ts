import { Message } from './notify-applicant-about-scholarship-application-request.interface';
import { dataSource } from 'ormconfig';
import { DataSourceService } from '../database/data-source';

export class NotifyApplicantAboutScholarshipApplicationRequest {
  constructor(private readonly dataSourceService: DataSourceService) {}

  getHandlerName(): string {
    return this.constructor.name;
  }

  async handleEvent(payload: Message) {
    try {
      // await this.dataSourceService.destroyDataSource();
      await this.dataSourceService.initializeDataSource();

      await dataSource.transaction(async (transaction) => {
        // const scholarshipApplicationRepository = transaction.getRepository(ScholarshipApplication);
        // const scholarshipApplication = await scholarshipApplicationRepository.findOne(payload.scholarshipApplicationId);
        // const applicant = await scholarshipApplication.applicant;
        // await this.emailService.sendEmail(applicant.email, 'Scholarship Application Request', 'Your scholarship application has been received.');
      });
    } catch (error) {
      console.log(error);
    } finally {
      await this.dataSourceService.destroyDataSource();
    }
  }
}
