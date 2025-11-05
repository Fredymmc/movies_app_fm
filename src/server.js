import app from './app.js'
import { connectDB } from './db/connect.js';

// Connect to the database
await connectDB();

app.listen(app.get('port'), () => {
  console.log(`Server running on port http://localhost:${app.get('port')}`)
})