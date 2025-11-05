import {Router} from 'express';
import genreRoutes from './genre.routes.js';
import actorRoutes from './actor.routes.js';
import directormRoutes from './director.routes.js';
import moviesRoutes from './movies.routes.js';

const router = Router();

router.use('/genres', genreRoutes);
router.use('/actors', actorRoutes);
router.use('/directors', directormRoutes);
router.use('/movies', moviesRoutes);

export default router;

