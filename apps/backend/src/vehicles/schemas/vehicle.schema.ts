import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type VehicleDocument = Vehicle & Document;

export enum VehicleType {
  SEDAN = 'SEDAN',
  SUV = 'SUV',
  VAN = 'VAN',
  MINIBUS = 'MINIBUS',
  BUS = 'BUS',
}

@Schema({ timestamps: true })
export class Vehicle {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  vendorId: Types.ObjectId;

  @Prop({ required: true })
  make: string;

  @Prop({ required: true })
  model: string;

  @Prop({ required: true, unique: true })
  registrationNumber: string;

  @Prop({ type: String, enum: VehicleType, required: true })
  type: VehicleType;

  @Prop({ required: true })
  capacity: number;

  @Prop({ required: true })
  pricePerKm: number;

  @Prop({ default: true })
  isAvailable: boolean;

  @Prop({ default: false })
  isVerified: boolean;

  @Prop([String])
  images: string[];
}

export const VehicleSchema = SchemaFactory.createForClass(Vehicle);
