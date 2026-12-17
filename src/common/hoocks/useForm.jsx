
// TODAVIA NO LO USO
import { useState } from "react";

export const useForm = (initialForm = {}) => {

    // Estado que almacena los valores del formulario.
    const [formState, setFormState] = useState(initialForm);

    // Actualiza el campo que ha cambiado.
    const onInputChange = (e) => {

        const { name, value } = e.target;

        setFormState({
            ...formState,
            [name]: value
        });

    };

    // Restablece el formulario a sus valores iniciales.
    const onResetForm = () => {
        setFormState(initialForm);
    };

    return {
        formState,
        onInputChange,
        onResetForm
    };

};
