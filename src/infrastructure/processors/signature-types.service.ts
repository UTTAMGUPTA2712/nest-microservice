import { Injectable } from '@nestjs/common';
import { NotifyApplicantAboutScholarshipApplicationRequest } from './notify-applicant-about-scholarship-application-request';

type SignatureEvent = 'sales.scholarship_application_requested';

@Injectable()
export class SignatureTypes {
  constructor(
    private readonly notifyApplicantAboutScholarshipApplicationRequest: NotifyApplicantAboutScholarshipApplicationRequest,
  ) {}
  public signatureTypes: Record<SignatureEvent, any[]> = {
    'sales.scholarship_application_requested': [
      this.notifyApplicantAboutScholarshipApplicationRequest,
    ],
  };

  public getSignatureTypes(): Record<SignatureEvent, any[]> {
    return this.signatureTypes;
  }
}
