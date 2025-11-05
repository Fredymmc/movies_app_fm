import db  from "../db/connect.js";
import { DataTypes } from "sequelize";
import { Actor } from "./actor.model.js";
import { Director } from "./director.model.js";
import { Genre } from "./genre.model.js";


export const Movie = db.define("movie", {  
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  image: {
    type: DataTypes.STRING,
    allowNull: false
  },
  synopsis: {
    type: DataTypes.STRING,
    allowNull: false
  },
  release_year: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});


Movie.belongsToMany(Actor, { through: 'Actor_Movie' });
Actor.belongsToMany(Movie, { through: 'Actor_Movie' });

Movie.belongsToMany(Director, { through: 'Director_Movie' });
Director.belongsToMany(Movie, { through: 'Director_Movie' });

Movie.belongsToMany(Genre, { through: 'Genre_Movie' });
Genre.belongsToMany(Movie, { through: 'Genre_Movie' });
