const express = require("express");
const app = express();
const port = 3000;
app.use(express.json());


//STATUS 200  - SUCESSO

app.get('/usuarios', (req, res)=>{
    res.status(200).json({
        mensagem: 'Lista de usuários retornada com sucesso'
    });
});

//STATUS  201  - SUCESSO
app.post('/usuarios',(req, res)=>{
    const usuario = req.body;

    res.status(201).json({
        mensagem: 'Usuário criado com sucesso',
        usuario
    });
});

//STATUS 400 ERRO DO CLIENTE
app.post('/login', (req, res)=>{

    const { email, senha } = req.body;

    if(!email || !senha){

        return res.status(400).json({
            erro: "E-mail e senha são obrigatórios."
        });
    }
    res.status(200).json({
        mensagem: 'Login realizado'
    })
   
});

//401 AUTORIZACAO
app.get('/perfil', (req, res)=>{

    const token = req.headers.authorization;

    if(!token){
        return res.status(401).json({
            erro: 'Token não informado.'
        });
    }
    res.status(200).json({
        mensagem: 'Perfil acessado.'
    });
    
});

//403 PERMISSAO
app.get('/admin', (req, res)=>{
    
});


// STATUS 404  NOT FOUND

app.get('/produto/:id', (req, res)=>{
    
});


//STATUS 500 INTERNAL SERVER ERROR

app.get('/erro', (req, res)=>{   

});


// STATUS 422  UNIDADE NAO PROCESSAVEL

app.post('/cadastro', (req, res)=>{
   
});




app.listen(port, ()=>{
    console.log(`Servidor rodando em http://localhost:${port}`);
})