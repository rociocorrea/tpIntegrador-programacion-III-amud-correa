import connection from "../database/db.js";


const selectUser = (email) => {
    return connection.query("SELECT * FROM users where email = ?", [email]);
}

export default{
    selectUser
}

