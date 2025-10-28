import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error(' MONGODB_URI no definido en .env');
  process.exit(1);
}

mongoose.connect(uri)
  .then(() => console.log(' MongoDB conectado'))
  .catch(err => {
    console.error(' Error MongoDB:', err);
    process.exit(1);
  });
