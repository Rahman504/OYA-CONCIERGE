import { Routes, Route } from 'react-router-dom';

export const AppRoutes = () => (
  <Routes>
    <Route path="*" element={<div>404 - Not Found</div>} />
  </Routes>
);