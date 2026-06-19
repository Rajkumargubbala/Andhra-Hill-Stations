import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type HotelDocument = Hotel & Document;

@Schema({ timestamps: true })
export class Hotel {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  vendorId: Types.ObjectId;

  @Prop({ required: true })
  district: string;

  @Prop({ required: true })
  address: string;

  @Prop([String])
  images: string[];

  @Prop([String])
  amenities: string[];

  @Prop({ default: false })
  isVerified: boolean;

  @Prop({ default: 0 })
  rating: number;

  @Prop()
  cancellationPolicy: string;
}

export const HotelSchema = SchemaFactory.createForClass(Hotel);
