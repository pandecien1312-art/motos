import { Router } from 'express';
import demoRoutes from '../../modules/demo/demo.routes';
import patinetaRoutes from '../../modules/patineta/patineta.routes';

const router = Router();

router.use('/demo', demoRoutes);
router.use('/patineta', patinetaRoutes);

export default router;