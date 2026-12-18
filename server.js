const { app, pool } = require('./app');

const PORT = process.env.PORT || 8080;

app.listen(PORT, async () => {
  console.log(`Server listening on port ${PORT}`);

  // The API cannot do anything useful without the database, so it exits if Postgres is unreachable.
  try {
    await pool.query('SELECT 1');
    console.log('Connected to database');
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
});
