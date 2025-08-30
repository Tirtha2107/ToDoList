import Todos from './components/Todos'
import AddTodo from './components/AddTodo'

function App() {

  return (
    <div className='bg-gray-300 h-screen'>
      <h1 className='text-5xl mb-5 text-center'>MY TODO</h1>
      <AddTodo />
      <Todos />

    </div>
  )
}

export default App
