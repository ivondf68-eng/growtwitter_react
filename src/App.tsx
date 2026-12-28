import './App.css'
import { store } from './config/data/store';
import AppRoutes from './config/routes'
import { Provider as ReduxProvider } from 'react-redux';

function App() {

  return (
    <ReduxProvider store={store}>
      <AppRoutes />
    </ReduxProvider>
  )
}

export default App
