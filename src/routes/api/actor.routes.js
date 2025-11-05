import { Router } from 'express';
import { create, remove, getAll, getOne, update, } from '../../controllers/actor.controllers.js';

const router = Router();

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

// router.post('/:id/genres', setGenres);

export default router;

