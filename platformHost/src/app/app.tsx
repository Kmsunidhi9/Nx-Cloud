import * as React from 'react';
import ProtectedRoute from "../routes/ProtectedRoute";
import {  Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import "../styles.css";


const IdentityApp = React.lazy(() => import('identityApp/Module'));
const AnalyticsApp = React.lazy(() => import('analyticsApp/Module'));

export default function App() {
  return (
    // <BrowserRouter>
      <React.Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute role="admin">
                <IdentityApp />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute role="user">
                < AnalyticsApp/>
              </ProtectedRoute>
            }
          />
        </Routes>
      </React.Suspense>
    // </BrowserRouter>
  );
}


