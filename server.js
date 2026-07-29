import express, { response } from "express";

const app = express();

app.use(express.json());

const port = 3000;

app.get('/soma', (req, res) => {    
    let n1 = Number(req.query.num1);
    let n2 = Number(req.query.num2);
    let total = n1 + n2;
    return res.status(200).json({resultado:total});
});

app.delete('/div', (req, res) => {    
    let n1 = Number(req.query.num1);
    let n2 = Number(req.query.num2);
    let total = n1 / n2;
    return res.json({resultado:total});
});

app.post('/sub', (req, res) =>  {    
    let n1 = Number(req.body.num1);
    let n2 = Number(req.body.num2);
    let total = n1 - n2;
    return res.json({resultado:total});
});

app.put('/mult/:num1/:num2', (req, res) =>  {    
    let n1 = Number(req.params.num1);
    let n2 = Number(req.params.num2);
    let total = n1 * n2;
    return res.json({resultado:total});
});

app.listen(port, () => {console.log(`Servidor rodando na porta ${port}`)});