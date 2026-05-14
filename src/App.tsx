/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import POS from './pages/POS';
import Inventory from './pages/Inventory';
import Reports from './pages/Reports';
import Employees from './pages/Employees';
import Settings from './pages/Settings';
import CompanyProfile from './pages/CompanyProfile';
import AI from './pages/AI';
import Tax from './pages/Tax';
import Suppliers from './pages/Suppliers';
import POSProducts from './pages/POSProducts';
import Login from './pages/Login';
import Accounting from './pages/Accounting';

import { StoreProvider } from './context/StoreContext';
import { LanguageProvider } from './context/LanguageContext';

import Setup from './pages/Setup';

// Protected Route Component
const ProtectedRoute = ({ children, requireSetup = true }: { children: React.ReactNode, requireSetup?: boolean }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const isSetupComplete = localStorage.getItem('sifinance_setup_complete') === 'true';
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (requireSetup && !isSetupComplete) {
    return <Navigate to="/setup" replace />;
  }

  return requireSetup ? <Layout>{children}</Layout> : <>{children}</>;
};

export default function App() {
  return (
    <StoreProvider>
      <LanguageProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route 
              path="/setup" 
              element={
                <ProtectedRoute requireSetup={false}>
                  <Setup />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/pos" 
              element={
                <ProtectedRoute>
                  <POS />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/pos/products" 
              element={
                <ProtectedRoute>
                  <POSProducts />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/inventory" 
              element={
                <ProtectedRoute>
                  <Inventory />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/suppliers" 
              element={
                <ProtectedRoute>
                  <Suppliers />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/ai" 
              element={
                <ProtectedRoute>
                  <AI />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/tax" 
              element={
                <ProtectedRoute>
                  <Tax />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/employees" 
              element={
                <ProtectedRoute>
                  <Employees />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/accounting" 
              element={
                <ProtectedRoute>
                  <Accounting />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/reports" 
              element={
                <ProtectedRoute>
                  <Reports />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/settings" 
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/settings/profile" 
              element={
                <ProtectedRoute>
                  <CompanyProfile />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </Router>
      </LanguageProvider>
    </StoreProvider>
  );
}
