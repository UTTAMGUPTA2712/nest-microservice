import { Module } from '@nestjs/common';
import { CreatePostModule } from './create-post/create-post.module';
import { FindFilteredPostModule } from './find-filtered-post/find-filtered-post.module';

@Module({
  imports: [, CreatePostModule, FindFilteredPostModule],
  providers: [],
  exports: [],
})
export class PostModule {}
