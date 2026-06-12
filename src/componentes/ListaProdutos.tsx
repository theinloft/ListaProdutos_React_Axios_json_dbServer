import { useEffect, useState } from 'react';
import listaProdutos from '../data/db.json'
import Card from './Card'
import axios from 'axios';

interface Produto {
    id: number;
    nome: string;
    titulo: string;
    preco: number;
}

const ListaProdutos = () => {

    const [produtos, setProdutos] = useState<Produto[]>([]);

    useEffect(() => {
        axios.get<Produto[]>("http://localhost:3000/produtos") 
            .then((response) => {
                
                setProdutos(response.data);
            })
            .catch((error) => {
                console.error("Erro ao buscar produtos com Axios:", error);
            });
    }, []);


    return (
        <div>
            <h3>Lista de Produtos</h3>
            <ul>
                {produtos.map((produto) => (
                    <Card key={produto.id} titulo={produto.nome}>
                        <h2>R$ {produto.preco}</h2>
                    </Card>
                ))}
            </ul>
        </div>
    );
};

export default ListaProdutos;