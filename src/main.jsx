import ReactDOM from 'react-dom/client'
import App from './App'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MessageContextProvider } from './components/MessageContext'
import { UserContextProvider } from './components/UserContext'
import { BrowserRouter as Router } from 'react-router-dom'

const queryClient = new QueryClient()
ReactDOM.createRoot(document.getElementById('root')).render(
    <Router>
        <QueryClientProvider client={queryClient}>
        <UserContextProvider>
            <MessageContextProvider>
                <App />
            </MessageContextProvider>
        </UserContextProvider>
    </QueryClientProvider>
    </Router>
)