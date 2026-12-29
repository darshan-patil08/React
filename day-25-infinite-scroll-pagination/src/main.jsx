import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
  import { ToastContainer } from 'react-toastify';
  import Infinite from './components/Infinite.jsx';
  
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'

const queryClient = new QueryClient()


createRoot(document.getElementById('root')).render(
<>
   <QueryClientProvider client={queryClient}>
    <Infinite />
    <ToastContainer />
    </QueryClientProvider>
</>
)
