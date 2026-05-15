import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import UploadInvoice from "./pages/UploadInvoice";
import InvoiceDetails from "./pages/InvoiceDetails";
import ManualInvoiceForm from "./pages/ManualInvoiceForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/upload" element={<UploadInvoice />} />

        <Route path="/invoice/:id" element={<InvoiceDetails />} />
        <Route path="/manual-invoice" element={<ManualInvoiceForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
