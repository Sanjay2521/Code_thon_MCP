const { pool, initDB } = require('../config/database');
require('dotenv').config();

const seedData = async () => {
  const client = await pool.connect();
  try {
    // Insert sample skills
    await client.query(`
      INSERT INTO skills (name, category, description) VALUES
      ('JavaScript', 'Programming', 'Modern JavaScript programming language'),
      ('React', 'Frontend', 'React.js library for building user interfaces'),
      ('Node.js', 'Backend', 'Server-side JavaScript runtime'),
      ('Python', 'Programming', 'High-level programming language'),
      ('SQL', 'Database', 'Structured Query Language for databases'),
      ('AWS', 'Cloud', 'Amazon Web Services cloud platform'),
      ('Docker', 'DevOps', 'Containerization platform'),
      ('Git', 'Version Control', 'Distributed version control system'),
      ('TypeScript', 'Programming', 'Typed superset of JavaScript'),
      ('PostgreSQL', 'Database', 'Advanced open source relational database')
      ON CONFLICT DO NOTHING;
    `);
    
    console.log('Sample data inserted successfully');
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    client.release();
  }
};

const main = async () => {
  try {
    await initDB();
    await seedData();
    console.log('Database initialization completed');
    process.exit(0);
  } catch (error) {
    console.error('Database initialization failed:', error);
    process.exit(1);
  }
};

main();