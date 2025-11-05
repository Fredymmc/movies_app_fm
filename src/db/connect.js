import { Sequelize } from "sequelize";

const sequelize = new Sequelize(process.env.DATABASE_URL)

export const connectDB = async () => {
  try {
    console.log('Conectando a la base de datos...')
    await sequelize.authenticate()
    console.log('Conexión exitosa a la base de datos.')    
    await sequelize.sync({ force: false, alter: false })
    console.log('Modelos sincronizados.')
  } catch (error) {
    console.error('Unable to connect to the database:', error)
  }
}

export default sequelize