import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GuidesService } from './guides.service';
import { GuidesController } from './guides.controller';
import { Guide, GuideSchema } from './schemas/guide.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Guide.name, schema: GuideSchema }]),
  ],
  providers: [GuidesService],
  controllers: [GuidesController],
})
export class GuidesModule {}
