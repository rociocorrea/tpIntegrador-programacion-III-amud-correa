import UserModels from "../models/user.models.js";
import bcrypt from "bcrypt";

export const createUserView = async (req, res) => {
    res.render("users", {
        title: "Crear Usuario"
    });
};

//CREATE
export const postUser = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        if (!nombre || !email || !password) {
            return res.render("users", {
                title: "Crear Usuario",
                message: "Todos los campos son obligatorios"
            });
        }

        if (nombre.trim().length < 2) {
            return res.render("users", {
                title: "Crear Usuario",
                message: "El nombre debe tener al menos 2 caracteres"
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        await UserModels.insertUser(nombre, email, passwordHash);

        res.render("users", {
            title: "Crear usuario",
            message: "Usuario creado exitosamente"
        });
    }
    catch (error) {
        console.log("Error creando usuario: ", error);

        res.render("users", {
            title: "Crear usuario",
            message: "Error interno al crear usuario"
        });
    }
}