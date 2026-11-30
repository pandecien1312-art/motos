import { ObjectId } from 'mongodb';

export type PatinetaCategory = 'patinetas' | 'bicicletas-bmx';

export interface Patineta {
  _id?: ObjectId;
  name: string;
  price: number;
  category: PatinetaCategory;
  brand?: string;
  wheelSize?: string;
  material?: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PatinetaDTO {
  name: string;
  price: number;
  category: PatinetaCategory;
  brand?: string;
  wheelSize?: string;
  material?: string;
}