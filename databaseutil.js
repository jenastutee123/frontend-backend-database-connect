const mysql=require('mysql2');
const pool=mysql.createPool({
    host:'localhost',
    user:'isha',
    password:'isha',
    database:'airpnp'});
module.exports=pool.promise();
