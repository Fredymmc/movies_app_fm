import { catchError } from '../middlewares/catchError.js'
import {Genre} from '../models/genre.model.js'


export const getAll = catchError(async (req, res) => {
    const genres = await Genre.findAll();
    res.send(genres);
});

export const getOne = catchError(async (req, res) => {
    const { id } = req.params;
    const genre = await Genre.findByPk(id);
    if (!genre) return res.status(404).send({ message: `Genre with id ${id} not found` });
    res.send( { message: `Genre with id ${id} found`, genre });
});

export const create = catchError(async (req, res) => {
    const newgenre = await Genre.create({ ...req.body });
    res.send({message: 'New genre created', genre: newgenre});
});

export const update = catchError(async (req, res) => {
    const { id } = req.params;
    const genreEdited = await Genre.update({ ...req.body }, { where: { id }, returning: true });
    res.send( { message: `Genre with id ${id} updated`, genre: genreEdited[1][0] });
});

export const remove = catchError(async (req, res) => {
    const { id } = req.params;
    await Genre.destroy({ where: { id } });
    res.status(204).end();
});


