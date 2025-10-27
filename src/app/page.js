import Image from "next/image";
import styles from "./page.module.css";
import Produto from './Produto.js';



export default function Home() {
  const produtos = [
    {
      nome: 'Relogio digital',
      descricao: 'Relogio chirque di urtima geração',
      preco: 500.00,
      imagemUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop'
    },
    {
      nome: 'Notebook Positivo',
      descricao: 'Leve, potente e com bateria boa',
      preco: 2000.00,
      imagemUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1926&auto=format&fit=crop'
    },
    {
      nome: 'Fone de Ouvido ',
      descricao: 'Qualidade boa ',
      preco: 100.00,
      imagemUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop'
    },
    {
      nome: 'Câmera Profissional',
      descricao: 'Capture em full HD',
      preco: 500.00,
      imagemUrl: 'https://images.unsplash.com/photo-1519638831568-d9897f54ed69?q=80&w=2070&auto=format&fit=crop'
    },
    {
      nome: 'Smartwatch Fitness',
      descricao: 'Monitore sua saúde e te deixa fit',
      preco: 1299.00,
      imagemUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1964&auto=format&fit=crop'
    }
  ];


  return (
      <main>
      <header>
        <p>Total de produtos: {produtos.length}</p>
      </header>
    
      <div>
        {produtos.map((produto, index) => (
          <Produto key={index} produto={produto} />
        ))}
      </div>
    </main>
  );
}
