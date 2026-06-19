import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type GuideDocument = Guide & Document;

@Schema({ timestamps: true })
export class Guide {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  experienceYears: number;

  @Prop([String])
  languages: string[];

  @Prop([String])
  specialties: string[]; // e.g., History, Wildlife, Adventure

  @Prop({ required: true })
  pricePerDay: number;

  @Prop({ default: false })
  isVerified: boolean;

  @Prop()
  certificationNumber: string;

  @Prop({ default: true })
  isAvailable: boolean;

  @Prop({ default: 0 })
  rating: number;
}

export const GuideSchema = SchemaFactory.createForClass(Guide);
