import {
  Body,
  Controller,
  Get,
  Inject,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreateUserService } from './create-user.service';
import { User } from 'src/domain/user/user.entity';
import { CreateUserDto } from './create-user.dto';

import {
  ClientProxy,
  EventPattern,
  MessagePattern,
} from '@nestjs/microservices';

@Controller('users')
export class CreateUserController {
  constructor(
    private userService: CreateUserService,
    @Inject('MATH_SERVICE') private client: ClientProxy,
  ) { }

  // @Post()
  @Get()
  @UsePipes(new ValidationPipe())
  async createUser(): Promise<any> {
    const data = await this.client.send({ type: 'createUser' }, {});
    console.log('data: ', data);
    return data;
    // return this.userService.createUser({});
  }

  @EventPattern('academic-teaching.evaluation-system.subject_graded')
  async createUserEvent(@Body() payload: CreateUserDto): Promise<User> {
    console.log('createUserEvent: ');
    console.log('payload: ', payload);
    return this.userService.createUser(payload);
  }

  @MessagePattern(undefined, {
    messageType: 'academic-teaching.evaluation-system.subject_graded',
  })
  async createUserMessagge(@Body() payload: CreateUserDto): Promise<any> {
    console.log('createUserMessagge: ');
    console.log('payload: ', payload);
    return {
      message: 'User created successfully',
    };
    return this.userService.createUser(payload);
  }
}
