import './App.css'
// ✅ Global styles

import Navbar from './components/Navbar.jsx';
// ✅ Top navigation bar

import { Route, Routes } from 'react-router-dom';
// ✅ React Router for navigation

import Visit from './pages/Visit.jsx';
import Countries from './pages/Countries.jsx';
import Referrels from './pages/Referrels.jsx';
// ✅ Pages (Visit, Countries, Referrals)

import Footer from './components/Footer.jsx';
// ✅ Footer component

import Search from './components/Search.jsx';
// ✅ Search input component

import { ToastContainer } from 'react-toastify';
// ✅ For showing toast notifications

function App() {
  return (
    <div>
      {/* ✅ Toast container for showing notifications */}
      <ToastContainer />

      {/* ✅ Navigation bar (always visible) */}
      <Navbar />

      {/* ✅ Search bar (always visible) */}
      <Search />

      {/* ✅ Routes to different pages */}
      <Routes>
        {/* Home route → Visit page */}
        <Route element={<Visit />} path='/'/>

        {/* Countries route */}
        <Route element={<Countries />} path='/countries'/>

        {/* Referrers route */}
        <Route element={<Referrels />} path='/referrers'/>
      </Routes>

      {/* ✅ Footer (always visible) */}
      <Footer />
    </div>
  )
}

export default App

