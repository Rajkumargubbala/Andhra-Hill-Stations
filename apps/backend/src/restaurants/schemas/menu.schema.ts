import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type MenuDocument = Menu & Document;

@Schema({ timestamps: true })
export class Menu {
  @Prop({ type: Types.ObjectId, ref: 'Restaurant', required: true })
  restaurantId: Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  category: string; // e.g., Starter, Main Course, Dessert

  @Prop([String])
  images: string[];

  @Prop({ default: true })
  isAvailable: boolean;

  @Prop({ default: false })
  isVegetarian: boolean;
}

export const MenuSchema = SchemaFactory.createForClass(Menu);
