import { Router } from 'express';
import { create, remove, getAll, getOne, update  } from '../../controllers/genre.controllers.js';

const router = Router();

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);


export default router;


