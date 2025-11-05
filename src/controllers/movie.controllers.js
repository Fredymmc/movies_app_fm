import { catchError } from '../middlewares/catchError.js'
import { Actor } from '../models/actor.model.js';
import { Director } from '../models/director.model.js';
import { Genre } from '../models/genre.model.js';
import { Movie } from '../models/movie.model.js';



export const getAll = catchError(async (req, res) => {
    const movies = await Movie.findAll( { include: [Actor, Director, Genre] });
    res.send(movies);
});

export const getOne = catchError(async (req, res) => {
    const { id } = req.params;
    const movie = await Movie.findByPk(id);
    if (!movie) return res.status(404).send({ message: `movie with id ${id} not found` });
    res.send( { message: `Movie with id ${id} found`, movie });
});

export const create = catchError(async (req, res) => {
    const newMovie = await Movie.create({ ...req.body });
    res.send({message: 'New movie created', movie: newMovie});
});

export const update = catchError(async (req, res) => {
    const { id } = req.params;
    const movieEdited = await Movie.update({ ...req.body }, { where: { id }, returning: true });
    res.send( { message: `Movie with id ${id} updated`, movie: movieEdited[1][0] });
});

export const remove = catchError(async (req, res) => {
    const { id } = req.params;
    await Movie.destroy({ where: { id } });
    res.status(204).end();    
});

export const setActors = catchError(async (req, res) => {
    const { id } = req.params;
    const movie = await Movie.findByPk(id);
    if (!movie) return res.status(404).send({ message: `movie with id ${id} not found` });
    await movie.setActors(req.body);
    const actors = await movie.getActors()
    res.json({ message: `movie set for actor with id ${id}`, actors });
});

export const setDirectors = catchError(async (req, res) => {
    const { id } = req.params;
    const movie = await Movie.findByPk(id);
    if (!movie) return res.status(404).send({ message: `movie with id ${id} not found` });
    await movie.setDirectors(req.body);
    const diretors = await movie.getActors()
    res.json({ message: `movie set for director with id ${id}`, diretors });
});

export const setGenres = catchError(async (req, res) => {
    const { id } = req.params;
    const movie = await Movie.findByPk(id);
    if (!movie) return res.status(404).send({ message: `movie with id ${id} not found` });
    await movie.setGenres(req.body);
    const genres = await movie.getActors()
    res.json({ message: `movie set for genres with id ${id}`, genres });
});
