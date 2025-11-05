import { Router } from 'express';
import { create, remove, getAll, getOne, update, setActors, setDirectors, setGenres, } from '../../controllers/movie.controllers.js';

const router = Router();

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

router.post('/:id/actors', setActors);
router.post('/:id/directors', setDirectors);
router.post('/:id/genres', setGenres);

export default router;

