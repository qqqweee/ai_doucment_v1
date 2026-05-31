import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Dashboard from "./pages/Dashboard";
import UploadInvoice from "./pages/UploadInvoice";
import InvoiceDetails from "./pages/InvoiceDetails";
import ManualInvoiceForm from "./pages/ManualInvoiceForm";
import Analytics from "./pages/Analytics";
import AppLayout from "./components/layout/AppLayout";

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
};

const pageTransition = {
  duration: 0.22,
  ease: [0.25, 0.1, 0.25, 1],
};

function AnimatedPage({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <AppLayout>
              <AnimatedPage>
                <Dashboard />
              </AnimatedPage>
            </AppLayout>
          }
        />

        <Route
          path="/upload"
          element={
            <AppLayout>
              <AnimatedPage>
                <UploadInvoice />
              </AnimatedPage>
            </AppLayout>
          }
        />

        <Route
          path="/invoice/:id"
          element={
            <AppLayout>
              <AnimatedPage>
                <InvoiceDetails />
              </AnimatedPage>
            </AppLayout>
          }
        />

        <Route
          path="/manual-invoice"
          element={
            <AppLayout>
              <AnimatedPage>
                <ManualInvoiceForm />
              </AnimatedPage>
            </AppLayout>
          }
        />

        <Route
          path="/analytics"
          element={
            <AppLayout>
              <AnimatedPage>
                <Analytics />
              </AnimatedPage>
            </AppLayout>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
