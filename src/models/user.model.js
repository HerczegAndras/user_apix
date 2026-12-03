const {DataTypes}= require('sequelize');
const sequelize=require('../db/sequelize')

const User=sequelize.define('User',{
    id:{
        type:DataTypes.INTEGER.UNSIGNED,
        primaryKey:true,
        autoIncrement:true
    },
    name:{
        type: DataTypes.STRING(100),
        allowNull:false,
        validate:{len:{args:[2,100],msg:'A név 2 és 100 karkater között legyen'}}

    },
    email:{
        type:DataTypes.STRING(150),
        allowNull:false,
        validate:{isEmail:{ msg:'Érvénytelen email cím'}},
        unique:true
    },
    password:{
        type:DataTypes.STRING(255),
        allowNull:false
    },
    // role:{
    //     type:DataTypes.ENUM('User','Admin'),
    //     allowNull:false,
    //     defaultValue:'User'
    // }
}, {
        tableName:'users',
        timestamps:true,
        defaultScope:{attributes:{exclude:['password']}},
        scopes:{withPassword: {attributes:{}}}

    }
);

module.exports=User;