import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import UploadInvoice from "./pages/UploadInvoice";
import InvoiceDetails from "./pages/InvoiceDetails";
import ManualInvoiceForm from "./pages/ManualInvoiceForm";
import Analytics from "./pages/Analytics";
import AppLayout from "./components/layout/AppLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout>
              <Dashboard />
            </AppLayout>
          }
        />

        <Route
          path="/upload"
          element={
            <AppLayout>
              <UploadInvoice />
            </AppLayout>
          }
        />

        <Route
          path="/invoice/:id"
          element={
            <AppLayout>
              <InvoiceDetails />
            </AppLayout>
          }
        />

        <Route
          path="/manual-invoice"
          element={
            <AppLayout>
              <ManualInvoiceForm />
            </AppLayout>
          }
        />

        <Route
          path="/analytics"
          element={
            <AppLayout>
              <Analytics />
            </AppLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
