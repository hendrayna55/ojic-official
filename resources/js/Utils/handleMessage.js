export const handleResponseError = ({
    error,
    setModalAlert
}) => {
    const status = error.response.status;
    console.log(`response ${status} => `, error);
    if (status == 422) {
        const errors = error.response.data;
        const messages = Object.values(errors).flat();

        setModalAlert({
            type: "warning",
            message: messages,
            isOpen: true,
        });
    } else {
        setModalAlert({
            type: "error",
            message: error.response.data.message,
            isOpen: true,
        });
    }
}

export const handleResponseSuccess = ({
    response,
    setModalAlert,
    handleAfter,
}) => {
    console.log(`response ${response.status} => `, response);
    setModalAlert({
        isOpen: true,
        type: "success",
        message: response.data.message,
        onConfirm: () => {
            handleAfter();
        },
    });
}