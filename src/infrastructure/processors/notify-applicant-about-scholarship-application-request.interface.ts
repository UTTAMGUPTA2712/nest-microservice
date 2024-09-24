interface MessageHeaders {
  type: string;
  content_type: string;
}

interface MessageProperties {
  messageId: string;
  type: string;
  appId: string;
  contentType: string;
  headers: MessageHeaders;
}

interface ScholarshipApplication {
  uuid: string;
}

interface Body {
  uuid: string;
  fired_at: Date;
  scholarship_application: ScholarshipApplication;
}

export interface Message {
  id: number;
  messageId: string;
  type: string;
  headers: MessageHeaders;
  properties: MessageProperties;
  body: Body;
  sent_at: Date | null;
  created_at: Date;
  updated_at: Date;
}
