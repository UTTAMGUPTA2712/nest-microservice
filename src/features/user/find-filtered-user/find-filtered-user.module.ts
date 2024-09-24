import { Module } from '@nestjs/common';
import { FindFilteredUserController } from './find-filtered-user.controller';
import { FindFilteredUserService } from './find-filtered-user.service';
import { UserRepository } from 'src/infrastructure/repositories/user/user.repository';

@Module({
  imports: [],
  controllers: [FindFilteredUserController],
  providers: [FindFilteredUserService, UserRepository],
  exports: [],
})
export class FindFilteredUserModule {
  constructor() {}
}
