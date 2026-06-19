import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type RoomDocument = Room & Document;

@Schema({ timestamps: true })
export class Room {
  @Prop({ type: Types.ObjectId, ref: 'Hotel', required: true })
  hotelId: Types.ObjectId;

  @Prop({ required: true })
  roomType: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  pricePerNight: number;

  @Prop({ required: true })
  capacity: number;

  @Prop({ required: true })
  totalQuantity: number;

  @Prop([String])
  amenities: string[];

  @Prop([String])
  images: string[];
}

export const RoomSchema = SchemaFactory.createForClass(Room);
