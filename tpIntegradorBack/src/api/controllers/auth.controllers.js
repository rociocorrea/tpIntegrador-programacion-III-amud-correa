import AuthModels from "../models/auth.models.js";
import bcrypt from "bcrypt";

export const getLogin = (req, res) =>{
    res.render("login",{
        title: "Login usuario",
        about: "Login de usuario admin"
    });
}

export const validateLogin = async (req, res) =>{
    try {
        //Extraemos los datos que vienen del cuerpo de la peticion post
        const {email, password} = req.body

        if (!email || !password){
            return res.render("login", {
                title: "Login usuario",
                about: "Login de usuario admin",
                error: "Faltan email o password"
            });
        }

        const [rows] = await AuthModels.selectUser(email);

        //Chequeamos que exista el usuario
        if(rows.length === 0){
            return res.render("login",{
                title: "Login usuario",
                about: "Login de usuario admin",
                error: "Credenciales incorrectas"
            });
        }

        const user = rows[0];
        const passwordValid = await bcrypt.compare(password, user.password);

        if (!passwordValid) {
            return res.render("login", {
                title: "Login usuario",
                about: "Login de usuario admin",
                error: "Credenciales incorrectas"
            });
        }

        //Guardamos la sesion
        req.session.user = {
            id: user.id,
            name: user.name,
            email: user.email
        }

        //Creada la sesion redirigimos a la pantalla principal
        res.redirect("/dashboard/principal")

    } catch (error) {
        console.log("Error en el login: ", error)
        res.status(500).json({
            message: "Error interno en el servidor"
        })
    }
};

//Endpoint para destruir sesion
export const logout = (req, res) =>{
        //Destruye la sesion
        req.session.destroy((err) =>{
            if(err){
                console.log("Error al destruir la sesion: ", err);
                return res.status(500).json({
                    message: "Error al cerrar la sesion"
                });
            }
            res.redirect("/login")
        })
    };