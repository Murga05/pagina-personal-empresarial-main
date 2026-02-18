const app = require('../server');
const { connectDB } = require('../src/config/db');

module.exports = async (req, res) => {
  try {
    await connectDB();
  } catch (error) {
    console.error('Error conectando MongoDB:', error.message);
  }

  return app(req, res);
};
