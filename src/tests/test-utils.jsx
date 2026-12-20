import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import librosReducer from '../store/librosSlice.js'

function createTestApolloClient() {
  return new ApolloClient({
    link: new HttpLink({ uri: '/graphql', fetch }),
    cache: new InMemoryCache(),
    defaultOptions: {
      watchQuery: { fetchPolicy: 'no-cache' },
      query: { fetchPolicy: 'no-cache' },
    },
  })
}

export function createTestStore(preloadedState) {
  return configureStore({
    reducer: { libros: librosReducer },
    preloadedState,
  })
}

export function renderWithRouter(ui, { route = '/', ...options } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>,
    options,
  )
}

export function renderWithProviders(
  ui,
  { route = '/', preloadedState, store = createTestStore(preloadedState), ...options } = {},
) {
  const client = createTestApolloClient()
  return {
    store,
    ...render(
      <Provider store={store}>
        <ApolloProvider client={client}>
          <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
        </ApolloProvider>
      </Provider>,
      options,
    ),
  }
}

export * from '@testing-library/react'
