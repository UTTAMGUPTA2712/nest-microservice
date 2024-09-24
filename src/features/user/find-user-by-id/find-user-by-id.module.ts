import { Module } from '@nestjs/common';
import { FindUserByIdController } from './find-user-by-id.controller';
import { FindUserByIdService } from './find-user-by-id.service';
import { UserRepository } from 'src/infrastructure/repositories/user/user.repository';

@Module({
  imports: [],
  controllers: [FindUserByIdController],
  providers: [FindUserByIdService, UserRepository],
  exports: [],
})
export class FindUserByIdModule {
  constructor() {}
}
