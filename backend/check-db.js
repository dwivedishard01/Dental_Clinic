const db = require('sqlite3');
const d = new db.Database('./dental_db.sqlite');
d.all('SELECT id, name, specialization FROM doctors ORDER BY id', (err, rows) => {
  if (err) console.error(err.message);
  else {
    console.log('DOCTORS IN DB:');
    rows.forEach(r => console.log(`  id=${r.id} | ${r.name} | ${r.specialization}`));
  }
  d.close();
});
