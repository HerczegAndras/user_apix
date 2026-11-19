const {sequelize} = require('../models');

(async ()=>{
    const force=process.argv.includes('--force');
    try {
        await sequelize.sync({force});
        console.log("Táblák szinkronizálva")
        
    } catch (error) {
         console.log("Sync hiba",error.messege)
    }
    finally {
        await sequelize.close();
    }
})();