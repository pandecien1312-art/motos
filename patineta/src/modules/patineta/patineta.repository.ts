import { Collection, ObjectId } from 'mongodb';
import { getDb } from '../../config/database';
import { Patineta, PatinetaCategory } from './patineta.model';

export class PatinetaRepository {
  private collection(): Collection<Patineta> {
    return getDb().collection<Patineta>('patinetas');
  }

  async create(data: Patineta): Promise<Patineta> {
    const result = await this.collection().insertOne(data);
    return { ...data, _id: result.insertedId };
  }

  async findAll(): Promise<Patineta[]> {
    return await this.collection().find().toArray();
  }

  async findByCategory(category: PatinetaCategory): Promise<Patineta[]> {
    return await this.collection().find({ category }).toArray();
  }

  async findById(id: string): Promise<Patineta | null> {
    return await this.collection().findOne({ _id: new ObjectId(id) });
  }

  async update(id: string, data: Partial<Patineta>): Promise<boolean> {
    const result = await this.collection().updateOne(
      { _id: new ObjectId(id) },
      { $set: data }
    );
    return result.modifiedCount > 0;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.collection().deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }
}