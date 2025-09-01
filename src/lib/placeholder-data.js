
export const salesActivity = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 5000 },
  { name: 'Apr', sales: 4500 },
  { name: 'May', sales: 6000 },
  { name: 'Jun', sales: 5500 },
];

export const inventorySummary = {
  totalValue: 125000,
  totalItems: 500,
  lowStockItems: 15,
  outOfStockItems: 5,
};

export const productDetails = [
  { id: 'PROD001', name: 'Wireless Mouse', stock: 150, price: 25.99, status: 'In Stock' },
  { id: 'PROD002', name: 'Bluetooth Keyboard', stock: 75, price: 49.99, status: 'In Stock' },
  { id: 'PROD003', name: 'USB-C Hub', stock: 10, price: 39.99, status: 'Low Stock' },
  { id: 'PROD004', name: 'Laptop Stand', stock: 0, price: 29.99, status: 'Out of Stock' },
  { id: 'PROD005', name: 'Webcam', stock: 200, price: 79.99, status: 'In Stock' },
];

export const purchaseOrders = [
  { id: 'PO001', supplier: 'Tech Supplies Inc.', date: '2023-10-26', status: 'Received' },
  { id: 'PO002', supplier: 'Office Goods Co.', date: '2023-10-28', status: 'Pending' },
  { id: 'PO003', supplier: 'Gadget World', date: '2023-11-02', status: 'Draft' },
];

export const salesOrders = [
  { id: 'SO001', customer: 'John Doe', date: '2023-10-25', status: 'Shipped' },
  { id: 'SO002', customer: 'Jane Smith', date: '2023-10-27', status: 'Processing' },
  { id: 'SO003', customer: 'Peter Jones', date: '2023-11-01', status: 'Delivered' },
];
