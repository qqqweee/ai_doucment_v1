// // services/invoiceNormalizer.js
// function sanitizeBBox(bbox) {
//   if (!Array.isArray(bbox) || bbox.length !== 4) {
//     return null;
//   }

//   const [x1, y1, x2, y2] = bbox.map(Number);

//   // invalid numbers
//   if ([x1, y1, x2, y2].some(isNaN)) {
//     return null;
//   }
//   if (x1 < 0 || y1 < 0 || x2 < 0 || y2 < 0) {
//     return null;
//   }
//   if (x2 <= x1 || y2 <= y1) {
//   return null;
// }
//   const width = x2 - x1;
//   const height = y2 - y1;

//   // impossible bbox
//   if (width <= 5 || height <= 5) {
//     return null;
//   }

//   // absurd bbox
//   if (width > 5000 || height > 5000) {
//     return null;
//   }

//   return [x1, y1, x2, y2];
// }

function normalizeString(value) {
  if (value === null || value === undefined) {
    return null;
  }

  return String(value).trim().replace(/\s+/g, " ");
}

function normalizeAmount(value) {
  if (!value) {
    return null;
  }

  const cleaned = String(value).replace(/[^0-9.-]/g, "");

  if (!cleaned) {
    return null;
  }

  return cleaned;
}

function normalizeDate(value) {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (isNaN(date.getTime())) {
    return normalizeString(value);
  }

  return date.toISOString().split("T")[0];
}

function normalizeConfidence(value) {
  const confidence = Number(value);

  if (isNaN(confidence)) {
    return 0;
  }

  if (confidence > 1) {
    return Math.min(confidence / 100, 1);
  }

  return Math.max(confidence, 0);
}

function normalizeBBox(bbox) {
  if (!Array.isArray(bbox) || bbox.length !== 4) {
    return null;
  }

  const cleaned = bbox.map((value) => {
    const num = Number(value);

    if (isNaN(num) || num < 0) {
      return 0;
    }

    return num;
  });

  return cleaned;
}

function normalizeField(field, type = "string") {
  if (!field) {
    return {
      value: null,
      confidence: 0,
      bbox: null,
    };
  }

  let normalizedValue = field.value;

  switch (type) {
    case "amount":
      normalizedValue = normalizeAmount(field.value);
      break;

    case "date":
      normalizedValue = normalizeDate(field.value);
      break;

    default:
      normalizedValue = normalizeString(field.value);
  }

  return {
    value: normalizedValue,
    confidence: normalizeConfidence(field.confidence),
    bbox: normalizeBBox(field.bbox),
  };
}

export function normalizeInvoiceData(data) {
  return {
    invoiceNumber: normalizeField(data.invoiceNumber),

    vendor: normalizeField(data.vendor),

    invoiceDate: normalizeField(data.invoiceDate, "date"),

    dueDate: normalizeField(data.dueDate, "date"),

    subtotal: normalizeField(data.subtotal, "amount"),

    tax: normalizeField(data.tax, "amount"),

    totalAmount: normalizeField(data.totalAmount, "amount"),

    currency: normalizeField(data.currency),

    paymentMethod: normalizeField(data.paymentMethod),

    lineItems: (data.lineItems || []).map((item) => ({
      description: normalizeField(item.description),

      quantity: normalizeField(item.quantity),

      unitPrice: normalizeField(item.unitPrice, "amount"),

      amount: normalizeField(item.amount, "amount"),
    })),

    isInvoice: Boolean(data.isInvoice),
  };
}
