import connection from "../database/db.js";

const selectUserById = (id) => {
    return connection.query(`SELECT * from users WHERE users.id = ?`, [id]);
};

const insertUser = (nombre, email, password) => {
    return connection.query(`INSERT into users (name, email, password) VALUES (?, ?, ?)`, [nombre, email, password]);
};

const deleteUserById = (id) => {
    return connection.query(`DELETE from users WHERE users.id = ?`, [id]);
};

export default {
    selectUserById,
    insertUser,
    deleteUserById,
}