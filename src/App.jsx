
import './App.css'
import InvoicingList from './Componets/InvoicingList';
import NavBar from './Componets/Navbar';
import ProdList from './Componets/ProdList';
import ProofingList from './Componets/ProofingList'
import { BrowserRouter, Routes, Route } from 'react-router-dom';


export default function App() {


  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<ProofingList />} />
          <Route path="/production" element={<ProdList />} />
          <Route path="/invoice" element={<InvoicingList />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}


