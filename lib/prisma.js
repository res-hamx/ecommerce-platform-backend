const { PrismaClient }= require('@prisma/client');
const prisma = new PrismaClient(); //From the deconstructed object, an instance of client is created.

module.exports = prisma; //export it and import wherever needed
