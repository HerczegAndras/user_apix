const bcrypt=require('bcrypt');
const { where } = require('sequelize');
const {sequelize, User}=require('../models');

const users=[
    {
        name:'Admin',
        email: 'admin@gyasz.com',
        password: 'admin123',
        role: 'Admin'

    },
    {
        name:'Teszt Elek',
        email: 'Tesztelek@Tesztgyasz.com',
        password: 'teszt123',
        role: 'User'

    }
];

(async ()=>{
    await sequelize.sync();
    for(const u of users){
        const hash=await bcrypt.hash(u.password,10)
        await User.findOrCreate({where:{email:u.email}, defaults:{...u, password:hash}});
    }
    await sequelize.close();
})();  //IIFE