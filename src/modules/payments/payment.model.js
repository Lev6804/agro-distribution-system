// Payment model for database field mapping
const fields = {
  id: 'id',
  orderId: 'order_id',
  amount: 'amount',
  paymentMethod: 'payment_method',
  transactionId: 'transaction_id',
  status: 'status',
  paymentDate: 'payment_date',
  notes: 'notes',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
};

function toResponse(row) {
  return {
    id: row.id,
    orderId: row.order_id,
    amount: row.amount,
    paymentMethod: row.payment_method,
    transactionId: row.transaction_id,
    status: row.status,
    paymentDate: row.payment_date,
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toDatabase(payload) {
  return {
    order_id: payload.orderId,
    amount: payload.amount,
    payment_method: payload.paymentMethod,
    transaction_id: payload.transactionId,
    status: payload.status || 'PENDING',
    payment_date: payload.paymentDate,
    notes: payload.notes,
  };
}

module.exports = {
  fields,
  toResponse,
  toDatabase
};
