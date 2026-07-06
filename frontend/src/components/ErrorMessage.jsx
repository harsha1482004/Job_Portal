function ErrorMessage({

    message

}) {

    return (

        <div
            style={{
                textAlign: "center",
                marginTop: "20px"
            }}
        >

            <h3>

                Error

            </h3>

            <p>

                {message}

            </p>

        </div>

    );

}

export default ErrorMessage;