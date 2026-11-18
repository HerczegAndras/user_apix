 const sequelize= require('./src/db/sequelize');

 sequelize.authenticate()
 .then(()=>console.log('Kapcsolat fasza'))
 .catch((err)=>console.error('Hiba a kapcsolat felépítésekor:', err.message))
 .finally(()=>sequelize.close());