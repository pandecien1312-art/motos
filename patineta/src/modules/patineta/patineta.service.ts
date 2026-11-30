import { PatinetaRepository } from './patineta.repository';
import { Patineta, PatinetaCategory, PatinetaDTO } from './patineta.model';

export class PatinetaService {
  private repository = new PatinetaRepository();

  async createPatineta(dto: PatinetaDTO): Promise<Patineta> {
    const newPatineta: Patineta = {
      name: dto.name,
      price: dto.price,
      category: dto.category,
      ...(dto.brand && { brand: dto.brand }),
      ...(dto.wheelSize && { wheelSize: dto.wheelSize }),
      ...(dto.material && { material: dto.material }),
      active: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return await this.repository.create(newPatineta);
  }

  async getAllPatinetas(category?: PatinetaCategory): Promise<Patineta[]> {
    if (category) {
      return await this.repository.findByCategory(category);
    }
    return await this.repository.findAll();
  }

  async getPatinetaById(id: string): Promise<Patineta | null> {
    return await this.repository.findById(id);
  }

  async updatePatineta(id: string, dto: Partial<PatinetaDTO>): Promise<boolean> {
    return await this.repository.update(id, { ...dto, updatedAt: new Date() });
  }

  async deletePatineta(id: string): Promise<boolean> {
    return await this.repository.delete(id);
  }
}