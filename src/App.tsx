import Card from "./componentes/Card"
import Contador from "./componentes/Contador"
import Hello from "./componentes/Hello"
import ListaCards from "./componentes/ListaCards"
import ListaProdutos from "./componentes/ListaProdutos"

function App() {
  return (
    <>
      <Hello nome="Fulano"></Hello>
      <Hello></Hello>
      <Card titulo="Produto 1">
        <h3>Descricao: Produto 1</h3>
        <h3>Preco: 30.0</h3>
      </Card>
      <ListaCards></ListaCards>
      <Contador></Contador>
      <ListaProdutos></ListaProdutos>
    </>
  )
}

export default App
