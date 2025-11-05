import { catchError } from '../middlewares/catchError.js'
import { Actor } from '../models/actor.model.js'


export const getAll = catchError(async (req, res) => {
    const actors = await Actor.findAll( { include: [] });
    res.send(actors);
});

export const getOne = catchError(async (req, res) => {
    const { id } = req.params;
    const actor = await Actor.findByPk(id);
    if (!actor) return res.status(404).send({ message: `Actor with id ${id} not found` });
    res.send( { message: `Actor with id ${id} found`, actor });
});

export const create = catchError(async (req, res) => {
    const newActor = await Actor.create({ ...req.body });
    res.send({message: 'New actor created', actor: newActor});
});

export const update = catchError(async (req, res) => {
    const { id } = req.params;
    const actorEdited = await Actor.update({ ...req.body }, { where: { id }, returning: true });
    res.send( { message: `Actor with id ${id} updated`, actor: actorEdited[1][0] });
});

export const remove = catchError(async (req, res) => {
    const { id } = req.params;
    await Actor.destroy({ where: { id } });
    res.status(204).end();
});



// export const setActors = catchError(async (req, res) => {
//     const { id } = req.params;
//     const artist = await Artist.findByPk(id);
//     if (!artist) return res.status(404).send({ message: `Artist with id ${id} not found` });
//     await artist.setGenres(req.body);
//     const genres = await artist.getGenres()
//     res.json({ message: `Genres set for artist with id ${id}`, genres });
// });

