import fs from 'fs';
const pool = require('./connect-pg')

export async function addSeoQuery(name,email,phone,message) {
var client = await pool.connect()
try 
{
    var result = await client.query('SELECT * FROM app.add_seo($1::text,$2::text,$3::text,$4::text)',[name,email,phone,message]);
} 
finally 
{
    client.release()
}
return result.rows[0];
};
