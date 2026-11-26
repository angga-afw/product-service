'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('products', [
      {
        nama_product: 'Product A',
        kategori: 'Kategori 1',
        harga: 10000,
        stock: 50,
        status: 'Tersedia',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nama_product: 'Product B',
        kategori: 'Kategori 2',
        harga: 20000,
        stock: 30,
        status: 'Tersedia',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nama_product: 'Product C',
        kategori: 'Kategori 1',
        harga: 15000,
        stock: 20,
        status: 'Tidak Tersedia',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('products', null, {});
  }
};
