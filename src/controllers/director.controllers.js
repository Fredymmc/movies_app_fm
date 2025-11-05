import { catchError } from '../middlewares/catchError.js'
import { Director } from '../models/director.model.js';
// import { Artist } from '../models/actor.model.js';
// import { Song } from '../models/song.model.js';


export const getAll = catchError(async (req, res) => {
    const directors = await Director.findAll( {include: [ ]} );
    res.send(directors);
});

export const getOne = catchError(async (req, res) => {
    const { id } = req.params;
    const director = await Director.findByPk(id);
    if (!director) return res.status(404).send({ message: `Director with id ${id} not found` });
    res.send( { message: `Director with id ${id} found`, director });
});

export const create = catchError(async (req, res) => {
    const newDirector = await Director.create({ ...req.body });
    res.send({message: 'New director created', director: newDirector});
});

export const update = catchError(async (req, res) => {
    const { id } = req.params;
    const directorEdited = await Director.update({ ...req.body }, { where: { id }, returning: true });
    res.send( { message: `Director with id ${id} updated`, director: directorEdited[1][0] });
});

export const remove = catchError(async (req, res) => {
    const { id } = req.params;
    await Director.destroy({ where: { id } });
    res.status(204).end();
});

