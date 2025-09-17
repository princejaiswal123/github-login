require('dotenv').config()
const express = require('express')
      const mongoose = require('mongoose')
    const authRoutes = require('./routes/auth');
       const cors = require('cors')
const app = express()

const PORT = process.env.PORT || 5000
      app.use(cors());
app.use(express.json())
        app.use('/auth', authRoutes)
        mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
        useUnifiedTopology: true,
})
         .then(() => {
          console.log('MongoDB connected')
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
})
.catch((err) => console.error('MongoDB connection error:', err))