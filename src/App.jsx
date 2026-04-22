import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import InventoryList from './pages/InventoryList';
import AddEditItem from './pages/AddEditItem';
import Header from './components/Header';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Header />
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<InventoryList />} />
            <Route path="/add" element={<AddEditItem />} />
            <Route path="/edit/:id" element={<AddEditItem />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
