const bcrypt = require('bcryptjs');

const password = '123';
const hash = bcrypt.hashSync(password, 10);
console.log('Password hash for "123":', hash);