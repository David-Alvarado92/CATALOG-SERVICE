const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

const catalogRoutes = require('./routes/catalog');
app.use('/api/catalog', catalogRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT || 4000, () => {
      console.log(`Catalog Service on :${process.env.PORT || 4000}`);
    });
  })
  .catch(err => console.error('Mongo error:', err));
