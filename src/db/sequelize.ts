import { Sequelize } from 'sequelize';

let connection: Sequelize = new Sequelize("nameuser", 'root', 'root', {
  host: "localhost",
  dialect: 'mysql', 
});

export default connection;