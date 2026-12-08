const addInput = (form_isian, name_input, value_input) => {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name_input;
    input.value = value_input;
    form_isian.appendChild(input);
};

export const handleRedirectPage = ({route, formData = {}}) => {
    // Buat form dinamis
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = route;

    // Tambahkan token CSRF dan method GET
    addInput(form, '_method', "GET");

    // Loop isi formData dan tambahkan input otomatis
    for (const [key, value] of Object.entries(formData)) {
        addInput(form, key, value);
    }

    // Submit form
    document.body.appendChild(form);
    form.submit();
};