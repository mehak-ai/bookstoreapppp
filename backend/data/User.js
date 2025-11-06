const bcrypt = require('bcryptjs');

const Users = [
    {
        name:'Admin',
        email:'admin@admin.com',
        password:bcrypt.hashSync('123456',10), 
        isAdmin:true
    },
    {
        name:'Mehak',
        email:'mehak@abc.com',
        password:bcrypt.hashSync('123456',10)
    },
    {
        name:'user',
        email:'user@xyz.com',
        password:bcrypt.hashSync('123456',10)
    }
];

module.exports=Users;