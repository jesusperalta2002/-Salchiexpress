const bcrypt = require('bcryptjs');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Escribe la contraseña que quieres encriptar: ', async (password) => {
  if (!password) {
    console.error('No se ingresó una contraseña.');
    rl.close();
    return;
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  console.log('\n¡Copia esta contraseña encriptada!:\n');
  console.log(hashedPassword);
  
  rl.close();
});