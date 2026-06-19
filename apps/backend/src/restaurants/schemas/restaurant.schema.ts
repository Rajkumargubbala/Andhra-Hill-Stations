import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type RestaurantDocument = Restaurant & Document;

@Schema({ timestamps: true })
export class Restaurant {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  vendorId: Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  address: string;

  @Prop({ required: true })
  district: string;

  @Prop([String])
  images: string[];

  @Prop([String])
  cuisineTypes: string[];

  @Prop({ default: false })
  isVerified: boolean;

  @Prop({ default: 0 })
  rating: number;
}

export const RestaurantSchema = SchemaFactory.createForClass(Restaurant);
