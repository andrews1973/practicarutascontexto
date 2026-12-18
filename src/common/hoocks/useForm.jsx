
import { useState } from "react";

export const useForm = (initialForm = {}) => {

    const [formState, setFormState] = useState(initialForm);

    /*
En lugar de tener un estado para cada campo:
const [email, setEmail] = useState("");
const [password, setPassword] = useState(""); tenemos
const [formState, setFormState] = useState({
    email: "",
    password: ""
});
    */

    // Actualiza el campo que ha cambiado.
    const onInputChange = ({ target }) => {

        const { name, value } = target;

        setFormState({
            ...formState, //Copiamos todas las propiedades que ya tenía el formulario.
            [name]: value //el nombre de la propiedad se obtiene del valor de la variable name
        });

    };

    // Restablece el formulario.
    const onResetForm = () => {
        setFormState(initialForm);
    };

    return {
        ...formState,
        formState,
        onInputChange,
        onResetForm
    };
};
/*
Propiedad	Qué contiene
email	El valor actual del email.
password	El valor actual de la contraseña.
formState	El objeto completo del formulario.
onInputChange	La función que actualiza los campos.
onResetForm	La función que restablece los campos.
*/