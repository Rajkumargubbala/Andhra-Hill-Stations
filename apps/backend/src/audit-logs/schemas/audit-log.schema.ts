import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type AuditLogDocument = AuditLog & Document;

@Schema({ timestamps: true })
export class AuditLog {
  @Prop({ required: true })
  userId: string; // The user who performed the action

  @Prop({ required: true })
  action: string; // VENDOR_APPROVED, USER_LOGIN, etc.

  @Prop()
  resourceId: string; // ID of the entity affected (optional)

  @Prop({ type: MongooseSchema.Types.Mixed })
  details: any; // Extra JSON context

  @Prop()
  ipAddress: string;
}

export const AuditLogSchema = SchemaFactory.createForClass(AuditLog);
