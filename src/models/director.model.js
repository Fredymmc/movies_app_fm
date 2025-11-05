import db  from "../db/connect.js";
import { DataTypes } from "sequelize";
// import { Artist } from "./actor.model.js";


export const Director = db.define("director", {  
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


// Artist.hasMany(Album);
// Album.belongsTo(Artist);
