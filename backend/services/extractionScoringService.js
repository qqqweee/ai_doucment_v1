function getFieldScore(field) {
  if (!field) {
    return 0;
  }

  let score = 0;

  if (field.value) {
    score += 50;
  }

  if (field?.bbox?.length) {
    score += 20;
  }

  score += Math.round((field.confidence || 0) * 30);

  return score;
}

export function scoreExtraction(data) {
  if (!data.isInvoice) {
    return {
      extractionScore: 0,
      extractionQuality: "not_invoice",
      confidenceScore: 0,
    };
  }

  const fields = [
    data.invoiceNumber,
    data.vendor,
    data.invoiceDate,
    data.totalAmount,
  ];

  const totalScore = fields.reduce((sum, field) => {
    return sum + getFieldScore(field);
  }, 0);

  const averageScore = Math.round(totalScore / fields.length);

  let extractionQuality = "poor";

  if (averageScore >= 80) {
    extractionQuality = "excellent";
  } else if (averageScore >= 60) {
    extractionQuality = "good";
  } else if (averageScore >= 40) {
    extractionQuality = "fair";
  }

  const confidenceScore = Math.min(100, Math.max(0, Math.round(averageScore)));

  return {
    extractionScore: averageScore,

    extractionQuality,

    confidenceScore,
  };
}
