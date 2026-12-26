import './App.css'
import ModalAlert from './components/ModalAlert'

function App() {

  return (
    <>
      <ModalAlert open={true} message='Fields not provided (username and password)' />
    </>
  )
}

export default App
