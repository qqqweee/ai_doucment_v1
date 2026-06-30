import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import UploadInvoice from "./pages/UploadInvoice";
import InvoiceDetails from "./pages/InvoiceDetails";
import ManualInvoiceForm from "./pages/ManualInvoiceForm";
import Analytics from "./pages/Analytics";

import AppLayout from "./components/layout/AppLayout";
import AnimatedPageLayout from "./components/layout/AnimatedPageLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route element={<AnimatedPageLayout />}>
            <Route path="/" element={<Dashboard />} />

            <Route path="/upload" element={<UploadInvoice />} />

            <Route path="/invoice/:id" element={<InvoiceDetails />} />

            <Route path="/manual-invoice" element={<ManualInvoiceForm />} />

            <Route path="/analytics" element={<Analytics />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
