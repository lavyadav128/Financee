import Papa from "papaparse";

export const exportCSV = (data) => {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv]);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "transactions.csv";
  a.click();
};