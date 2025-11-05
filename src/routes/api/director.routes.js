import { Router } from 'express';
import { create, remove, getAll, getOne, update } from '../../controllers/director.controllers.js';

const router = Router();

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);



export default router;

// {
//     "first_name": "Matthew",
//     "last_name": "McConaughey",
//     "nationality": "USA",
//     "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Matthew_McConaughey_2019_%2848648344772%29.jpg/960px-Matthew_McConaughey_2019_%2848648344772%29.jpg",
//     "birthday": "1969-11-04"
// }