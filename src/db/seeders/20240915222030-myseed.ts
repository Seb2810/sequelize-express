'use strict';

import QueryInterface from 'sequelize';

import { DataTypes } from "sequelize";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (QueryInterface: any , Sequelize: any ) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    await QueryInterface.bulkInsert("toys", [
        {
            id: 1,
            name: 'super car',
            price: 10,
            quantity: 3,
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            id: 2,
            name: 'planer Drone',
            price: 10,
            quantity: 2,
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    ]);

    await QueryInterface.bulkInsert("kids", [
        {
            id: 1,
            name: 'Wyatt',
            toyId: 1,
            firstname: 'john',
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            id: 2,
            name: 'Tombstone',
            toyId: 2,
            firstname: 'Marco',
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    ]);

   

  },

  async down (queryInterface: any, Sequelize : any) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('toys', null, {});
    await queryInterface.bulkDelete('kids', null, {});
  }
};
