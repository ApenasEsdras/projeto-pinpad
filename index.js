const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.post('/pinpad', (req, res) => {
    const { sessionId, metodo, parametros } = req.body;

    if (!sessionId || metodo !== 'obterDadosPinPad' || !parametros?.tipoDocumento) {
        return res.status(400).json({
            message: 'Requisição inválida',
            result: null,
            sessionNotFound: true,
            error: true
        });
    }

    const tipoDoc = parametros.tipoDocumento;
    let retornoPinpad = '';

    switch (tipoDoc) {
        case '1':
            retornoPinpad = '12345678900';
            break;
        case '2':
            retornoPinpad = '12345678000199';
            break;
        case '3':
            retornoPinpad = '11912345678';
            break;
        default:
            return res.status(400).json({
                message: 'tipoDocumento inválido',
                result: null,
                sessionNotFound: false,
                error: true
            });
    }

    res.json({
        records: {
            message: "Success",
            result: {
                retornoPinpad,
                cpfCnpjInvalido: false
            },
            sessionNotFound: false,
            error: false
        }
    });

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
