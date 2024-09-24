import { HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

export class ScholarshipApplicationRequestNotFound extends HttpException {
  constructor(
    message: string = "Scholarship application request not found", 
    status: HttpStatus = HttpStatus.NOT_FOUND
  ) {
    super(message , status);
  }
}

export class NoPersonalDetailsAvailable extends HttpException {
  constructor(
    message: string = "Personal details not found", 
    status: HttpStatus = HttpStatus.NO_CONTENT
  ) {
    super(message, status);
  }
}

export class ProgramDoesNotExist extends HttpException {
  constructor(
    message: string = "Program does not exist", 
    status: HttpStatus = HttpStatus.BAD_REQUEST
  ) {
    super(message , status);
  }
}

export function handleError(res: Response, error) {
  return res
    .status(error?.status ?? HttpStatus.INTERNAL_SERVER_ERROR)
    .json({ error: error.message ?? 'Internal Server Error' });
}