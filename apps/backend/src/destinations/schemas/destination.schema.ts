import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type DestinationDocument = Destination & Document;

@Schema({ timestamps: true })
export class Destination {
  @Prop({ required: true, unique: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  district: string;

  @Prop({ required: true, default: 'Andhra Pradesh' })
  state: string;

  @Prop([String])
  images: string[];

  @Prop()
  bestTimeToVisit: string;

  @Prop()
  timings: string;

  @Prop()
  entryFee: string;

  @Prop()
  locationCoordinates: string; // e.g. "17.6868,83.2185"

  @Prop([String])
  activities: string[];
}

export const DestinationSchema = SchemaFactory.createForClass(Destination);
