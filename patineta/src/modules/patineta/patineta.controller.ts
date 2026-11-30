import { Request, Response } from 'express';
import { PatinetaService } from './patineta.service';
import { PatinetaCategory } from './patineta.model';

export class PatinetaController {
  private service = new PatinetaService();
  private validCategories: PatinetaCategory[] = ['patinetas', 'bicicletas-bmx'];

  create = async (req: Request, res: Response): Promise<void> => {
    try {
      const { name, price, category, brand, wheelSize, material } = req.body;
      if (!name || price === undefined || !category) {
        res.status(400).json({ message: 'Los campos name, price y category son obligatorios.' });
        return;
      }
      if (!this.validCategories.includes(category)) {
        res.status(400).json({ message: "La categoría debe ser 'patinetas' o 'bicicletas-bmx'." });
        return;
      }
      const patineta = await this.service.createPatineta({
        name,
        price,
        category,
        brand,
        wheelSize,
        material,
      });
      res.status(201).json(patineta);
    } catch (error) {
      res.status(500).json({ message: 'Error al crear la patineta o bicicleta BMX', error });
    }
  };

  getAll = async (req: Request, res: Response): Promise<void> => {
    const categoryQuery = req.query.category as PatinetaCategory | undefined;
    if (categoryQuery && !this.validCategories.includes(categoryQuery)) {
      res.status(400).json({ message: "Categoría inválida. Usa 'patinetas' o 'bicicletas-bmx'." });
      return;
    }
    const patinetas = await this.service.getAllPatinetas(categoryQuery);
    res.json(patinetas);
  };

  getById = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const patineta = await this.service.getPatinetaById(id);
    if (!patineta) {
      res.status(404).json({ message: 'Patineta o bicicleta BMX no encontrada' });
      return;
    }
    res.json(patineta);
  };

  update = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (req.body.category && !this.validCategories.includes(req.body.category)) {
      res.status(400).json({ message: "Categoría inválida. Usa 'patinetas' o 'bicicletas-bmx'." });
      return;
    }
    const updated = await this.service.updatePatineta(id, req.body);
    if (!updated) {
      res.status(404).json({ message: 'No se pudo actualizar la patineta o bicicleta BMX' });
      return;
    }
    res.json({ message: 'Patineta o bicicleta BMX actualizada exitosamente' });
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const deleted = await this.service.deletePatineta(id);
    if (!deleted) {
      res.status(404).json({ message: 'No se pudo eliminar la patineta o bicicleta BMX' });
      return;
    }
    res.json({ message: 'Patineta o bicicleta BMX eliminada exitosamente' });
  };
}