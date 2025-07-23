export const getTransactions = (userId) =>
  fetch(`/api/transactions?userId=${userId}`).then((r) => r.json());

export const postTransaction = (tx) =>
  fetch("/api/transactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tx),
  });
