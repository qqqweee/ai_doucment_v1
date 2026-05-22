export const validateInvoiceData = (invoiceData) => {
  const errors = [];
  const warnings = [];

  // Required fields
  if (!invoiceData.vendor?.value?.trim()) {
    errors.push("Missing vendor name");
  }

  if (!invoiceData.totalAmount?.value) {
    errors.push("Missing total amount");
  }

  // Amount validation
  const subtotal = Number(invoiceData.subtotal?.value || 0);

  const tax = Number(invoiceData.tax?.value || 0);

  const total = Number(invoiceData.totalAmount?.value || 0);

  if (subtotal < 0 || tax < 0 || total < 0) {
    errors.push("Negative monetary values detected");
  }

  if (total < subtotal) {
    warnings.push("Total amount is smaller than subtotal");
  }

  // Date validation
  if (invoiceData.invoiceDate?.value) {
    const invoiceDate = new Date(invoiceData.invoiceDate?.value);

    if (isNaN(invoiceDate.getTime())) {
      errors.push("Invalid invoice date");
    }
  }

  if (invoiceData.dueDate?.value) {
    const dueDate = new Date(invoiceData.dueDate?.value);

    if (isNaN(dueDate.getTime())) {
      errors.push("Invalid due date");
    }
  }

  // Line item validation
  if (Array.isArray(invoiceData.lineItems)) {
    invoiceData.lineItems.forEach((item, index) => {
      if (!item.description?.value?.trim()) {
        warnings.push(`Line item ${index + 1} missing description`);
      }

      if (Number(item.amount?.value || 0) < 0) {
        errors.push(`Line item ${index + 1} has negative amount`);
      }
    });
  }

  const isValidInvoice = errors.length === 0;

  return {
    isValidInvoice,
    errors,
    warnings,
  };
};
