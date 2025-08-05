/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App*/

import { Toaster } from "@/components/ui/sonner";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Index from "@/Pages/Index";
import Scholarships from "@/Pages/Scholarships";
import Jobs from "@/Pages/Jobs";
import Marketplace from "@/Pages/Marketplace";
import Freelance from "@/Pages/Freelance";
import Directory from "@/Pages/Directory";
import Academy from "@/Pages/Academy";
import RealEstate from "@/Pages/RealEstate";
import Hosting from "@/Pages/Hosting";
import News from "@/Pages/News";
import NotFound from "@/Pages/Notfound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/scholarships" element={<Scholarships />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/freelance" element={<Freelance />} />
            <Route path="/directory" element={<Directory />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/real-estate" element={<RealEstate />} />
            <Route path="/hosting" element={<Hosting />} />
            <Route path="/news" element={<News />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;