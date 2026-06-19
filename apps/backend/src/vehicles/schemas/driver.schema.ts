import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type DriverDocument = Driver & Document;

@Schema({ timestamps: true })
export class Driver {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  vendorId: Types.ObjectId;

  @Prop({ required: true })
  firstName: string;

  @Prop({ required: true })
  lastName: string;

  @Prop({ required: true, unique: true })
  licenseNumber: string;

  @Prop({ required: true })
  phoneNumber: string;

  @Prop({ default: false })
  isVerified: boolean;

  @Prop([String])
  languages: string[];
}

export const DriverSchema = SchemaFactory.createForClass(Driver);
