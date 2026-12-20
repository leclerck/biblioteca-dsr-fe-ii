import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { ApolloProvider } from '@apollo/client/react'
import { Provider } from 'react-redux'
import { apolloClient } from './apollo/client.js'
import { store } from './store/index.js'
import App from './App.jsx'
import './index.css'

async function enableMocking() {
  const { worker } = await import('./mocks/browser.js')
  return worker.start({
    onUnhandledRequest: 'bypass',
  })
}

enableMocking()
  .then(() => {
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <Provider store={store}>
          <ApolloProvider client={apolloClient}>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </ApolloProvider>
        </Provider>
      </StrictMode>,
    )
  })
  .catch((error) => {
    console.error('No se pudo iniciar la app:', error)
  })
