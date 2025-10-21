import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from "./components/Layout"
import { ThemeProvider } from './context/ThemeProvider'
import { WeatherDashboard } from './pages/WeatherDashboard'
import CityPage from './pages/CityPage'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
const queryClient = new QueryClient(
  {
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,  // 数据保鲜时间：5分钟
        gcTime: 10 * 60 * 1000,     // 垃圾回收时间：10分钟
        retry: false,               // 禁用自动重试
        refetchOnWindowFocus: false // 禁用窗口聚焦时重新请求
      }
    }
  }
)
function App() {
  return (
    <QueryClientProvider client={queryClient}>

      <BrowserRouter>
        <ThemeProvider defaultTheme='dark'>
          <Layout >
            <Routes>
              <Route path='/' element={<WeatherDashboard />}></Route>
              <Route path='/city/:cityName' element={<CityPage />}></Route>
            </Routes>
          </Layout>

        </ThemeProvider>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>


  )
}

export default App