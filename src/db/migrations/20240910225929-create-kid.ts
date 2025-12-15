import { QueryInterface, DataTypes } from 'sequelize';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface: QueryInterface, Sequelize:typeof DataTypes) { 
    await queryInterface.createTable('Kids', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING
      },
      firstname: {
        type: Sequelize.STRING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      toyId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Toys',
          key: 'id',
        },
         onDelete: 'CASCADE',
      onUpdate: 'CASCADE'
      },
    });

    await queryInterface.addColumn(
        'Kids', // name of Source model
        'toyId', // name of the key we're adding 
        { 
          type: Sequelize.INTEGER ,
          references: {
            model: 'Kids', // name of Target model
            key: 'id', // key in Target model that we're referencing
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE',
        }
      )
    },
 
  async down(queryInterface:QueryInterface, Sequelize:any) {
    await queryInterface.dropTable('Kids');
  }
};