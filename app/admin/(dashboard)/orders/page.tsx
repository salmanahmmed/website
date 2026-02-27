import { orders } from '@/lib/mock-data';

export default function AdminOrdersPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-bold">Order Management</h1>
      <div className="glass rounded-2xl p-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-xl bg-white/70 p-4"><p className="text-sm">Total orders</p><p className="text-xl font-semibold">{orders.length}</p></div>
          <div className="rounded-xl bg-white/70 p-4"><p className="text-sm">Revenue</p><p className="text-xl font-semibold">₹{orders.reduce((t, o) => t + o.amount, 0)}</p></div>
          <div className="rounded-xl bg-white/70 p-4"><p className="text-sm">Top product</p><p className="text-xl font-semibold">Saffron Glow Serum</p></div>
        </div>
      </div>
      <div className="glass overflow-auto rounded-2xl p-4">
        <table className="w-full text-sm">
          <thead><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Status</th><th>Update</th></tr></thead>
          <tbody>{orders.map((order) => <tr key={order.id} className="border-t"><td>{order.id}</td><td>{order.customerName}</td><td>₹{order.amount}</td><td>{order.status}</td><td><select className="rounded border p-1"><option>Pending</option><option>Paid</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
