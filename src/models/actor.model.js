import db  from "../db/connect.js";
import { DataTypes } from "sequelize";

export const Actor = db.define("actors", {  
  first_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  last_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  nationality: {
    type: DataTypes.STRING,
    allowNull: false
  },
  image: {
    type: DataTypes.STRING,
    allowNull: false
  },
  birthday: {
    type: DataTypes.DATE,
    allowNull: false
  }
});

// Artist.belongsToMany(Genre, { through: 'ArtistGenres' });
// Genre.belongsToMany(Artist, { through: 'ArtistGenres' });


// const artist1 = {
//   "name": "The Beatles",
//   "country": "United Kingdom",
//   "formationYear": 1960,
//   "image": "https://example.com/beatles.jpg"
// };

// const artist2 = {
//   "name": "Michael Jackson",
//   "country": "United States",
//   "formationYear": 1987,
//   "image": "https://example.com/michael_jackson.jpg"
// };

// const artist3 = {
//   "name": "linkin park",
//   "country": "United States",
//   "formationYear": 1996,
//   "image": "https://example.com/linkin_park.jpg"
// };




