const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs"); // fs == File System - FS, é possível realizar operações como ler, escrever, apagar, renomear e manipular arquivos

app.get("/produtos", (req, res) => {
    try {

        const data = fs.readFileSync("./produtos.json", "utf-8"); // Leitura SÍNCRONA do conteúdo do arquivo "produtos.json" -- "data" == dados

        let produtos = JSON.parse(data); // Transforma arquivo JSON em objeto JS -- dentro do () passa aonde está o conteúdo no caso "data"

        const {nomeProduto, precoMaior, precoMenor, precoProduto} = req.query;

        if (nomeProduto) { // Verifica produto por produto - se for igual o nome do produto mantém
            produtos = produtos.filter(produto => produto.nome.toLowerCase() // Filtra produto o produto.nome
                .includes(nomeProduto.toLowerCase())); // Includes ve se tem INCLUSO no texto - ex. "Note" / Aperece todos itens que iniciam com "Note"
        }

        
        if(precoProduto){ // Verifica os preços MENORES E MAIORES que os valores inseridos pelo USUÁRIO
            produtos = produtos.filter(produto => produto.preco <= precoMenor && produto.preco >= precoMaior)
        }

        if (precoMenor) { // Verifica se o PREÇO é MENOR que o valor inserido pelo USUÁRIO
            produtos = produtos.filter(produto => produto.preco <= precoMenor);
        }

        if (precoMaior) { // Verifica se o PREÇO é MAIOR que o valor inserido pelo USUÁRIO
            produtos = produtos.filter(produto => produto.preco >= precoMaior);
        }


        res.status(200).json(produtos);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error); // Erro que vai mostrar no CONSOLE
        res.status(500).json({ erro: "Erro interno no servidor ao processar os produtos!" }) // Erro que vai mostrar para o CLIENTE
    }
});

app.listen(PORT, () => {
    console.log(`Servidor está rodando em http://localhost:${PORT}`)
})