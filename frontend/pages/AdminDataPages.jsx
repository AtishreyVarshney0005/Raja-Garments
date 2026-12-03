import { useMemo, useState } from "react";
import {
  CircleAlert,
  Eye,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { inr } from "../data.js";

const PAYMENT_STATUSES = ["Pending", "Paid", "Failed", "Refunded"];
const ORDER_STATUSES = ["New", "Processing", "Shipped", "Delivered", "Cancelled"];

function OrderDialog({ order, products, onClose, onSave }) {
  const initialProduct = products.find((product) => product.id === order?.productId) || products[0];
  const [productId, setProductId] = useState(initialProduct?.id ?? "");
  const [quantity, setQuantity] = useState(order?.quantity || 1);
  const [total, setTotal] = useState(order?.total ?? initialProduct?.price ?? "");
  const [error, setError] = useState("");

  const handleProductChange = (event) => {
    const nextId = Number(event.target.value);
    setProductId(nextId);
    const selected = products.find((product) => product.id === nextId);
    if (selected) setTotal(selected.price * quantity);
  };

  const handleQuantityChange = (event) => {
    const nextQuantity = Number(event.target.value);
    setQuantity(nextQuantity);
    const selected = products.find((product) => product.id === Number(productId));
    if (selected) setTotal(selected.price * nextQuantity);
  };

  const [saving, setSaving] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    const fields = new FormData(event.currentTarget);
    const customerName = String(fields.get("customerName") || "").trim();
    const customerEmail = String(fields.get("customerEmail") || "").trim();
    const customerPhone = String(fields.get("customerPhone") || "").trim();
    const selectedProduct = products.find((product) => product.id === Number(productId));
    const orderTotal = Number(total);

    if (!customerName || (!customerEmail && !customerPhone) || !selectedProduct) {
      setError("Enter the customer name, at least one contact detail, and a product.");
      return;
    }
    if (!Number.isFinite(orderTotal) || orderTotal <= 0 || !Number.isInteger(quantity) || quantity < 1) {
      setError("Enter a valid order total and quantity.");
      return;
    }

    setSaving(true);
    try {
      await onSave({
      ...order,
      id: order?.id || `RG-${Date.now()}`,
      orderNumber: order?.orderNumber || `RG-${String(Date.now()).slice(-7)}`,
      createdAt: order?.createdAt || new Date().toISOString(),
      customerName,
      customerEmail,
      customerPhone,
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      quantity,
      total: orderTotal,
      paymentMethod: String(fields.get("paymentMethod") || "").trim(),
      paymentStatus: String(fields.get("paymentStatus") || "Pending"),
      orderStatus: String(fields.get("orderStatus") || "New"),
      });
    } catch (saveError) {
      setError(saveError.message || "The order could not be saved.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="admin-product-modal" role="dialog" aria-modal="true" aria-labelledby="admin-order-dialog-title">
        <div className="admin-modal-heading">
          <div>
            <span className="admin-overline">MANUAL ORDER</span>
            <h2 id="admin-order-dialog-title">{order ? "Edit order" : "Add order"}</h2>
          </div>
          <button type="button" className="admin-icon-button" aria-label="Close dialog" onClick={onClose} disabled={saving}><X size={20} /></button>
        </div>
        <form className="admin-product-form" onSubmit={submit}>
          <label>Customer name<input name="customerName" defaultValue={order?.customerName || ""} maxLength="100" required /></label>
          <div className="admin-form-row">
            <label>Email<input name="customerEmail" type="email" defaultValue={order?.customerEmail || ""} /></label>
            <label>Phone<input name="customerPhone" type="tel" defaultValue={order?.customerPhone || ""} /></label>
          </div>
          <div className="admin-form-row">
            <label>Product
              <select value={productId} onChange={handleProductChange} required>
                {products.map((product) => <option value={product.id} key={product.id}>{product.name}</option>)}
              </select>
            </label>
            <label>Quantity<input type="number" min="1" max="999" step="1" value={quantity} onChange={handleQuantityChange} required /></label>
          </div>
          <div className="admin-form-row">
            <label>Order total (₹)<input type="number" min="1" step="1" value={total} onChange={(event) => setTotal(event.target.value)} required /></label>
            <label>Payment method<input name="paymentMethod" defaultValue={order?.paymentMethod || "Cash on delivery"} maxLength="50" /></label>
          </div>
          <div className="admin-form-row">
            <label>Payment status
              <select name="paymentStatus" defaultValue={order?.paymentStatus || "Pending"}>
                {PAYMENT_STATUSES.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
            <label>Order status
              <select name="orderStatus" defaultValue={order?.orderStatus || "New"}>
                {ORDER_STATUSES.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
          </div>
          {error && <p className="admin-form-error" role="alert">{error}</p>}
          <div className="admin-modal-actions">
            <button type="button" className="admin-secondary-button" onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" className="admin-primary-button" disabled={saving}>{saving ? "Saving..." : order ? "Save order" : "Create order"}</button>
          </div>
        </form>
      </section>
    </div>
  );
}

export function OrdersManager({ orders, products, onOrdersChange }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [editingOrder, setEditingOrder] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const filteredOrders = useMemo(() => {
    const term = query.trim().toLowerCase();
    return [...orders]
      .filter((order) => statusFilter === "All statuses" || order.orderStatus === statusFilter)
      .filter((order) => !term || `${order.orderNumber} ${order.customerName} ${order.customerEmail} ${order.customerPhone}`.toLowerCase().includes(term))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [orders, query, statusFilter]);

  const saveOrder = async (order) => {
    const nextOrders = orders.some((item) => item.id === order.id)
      ? orders.map((item) => item.id === order.id ? order : item)
      : [order, ...orders];
    try {
      await onOrdersChange(nextOrders);
      setNotice(orders.some((item) => item.id === order.id) ? "Order updated." : "Order added.");
      setDialogOpen(false);
      setEditingOrder(null);
    } catch (error) {
      setNotice(`Order could not be saved: ${error.message}`);
      throw error;
    }
  };

  const deleteOrder = async (order) => {
    if (!window.confirm(`Delete order ${order.orderNumber}?`)) return;
    try {
      await onOrdersChange(orders.filter((item) => item.id !== order.id));
      setNotice("Order deleted.");
    } catch (error) {
      setNotice(`Order could not be deleted: ${error.message}`);
    }
  };

  return (
    <section className="admin-data-page">
      <div className="admin-page-heading">
        <div><span className="admin-overline">CUSTOMER FULFILMENT</span><h1>Orders<span>.</span></h1><p>Add and track orders entered by the store owner.</p></div>
        <button type="button" className="admin-primary-button" onClick={() => { setEditingOrder(null); setDialogOpen(true); }} disabled={!products.length}><Plus size={19} /> Add order</button>
      </div>
      <div className="admin-local-note"><CircleAlert size={18} /><span>Orders are stored in the backend and entered manually by the owner; no payment gateway is connected.</span></div>
      {notice && <div className="admin-notice" role="status">{notice}<button type="button" aria-label="Dismiss notification" onClick={() => setNotice("")}><X size={17} /></button></div>}
      <section className="admin-panel admin-data-panel">
        <div className="admin-products-toolbar">
          <label className="admin-search"><Search size={18} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search order or customer..." aria-label="Search orders and customers" /></label>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by order status">
            <option>All statuses</option>{ORDER_STATUSES.map((status) => <option key={status}>{status}</option>)}
          </select>
          <span className="admin-results-count">{filteredOrders.length} of {orders.length} orders</span>
        </div>
        <div className="admin-table-scroll">
          <table className="admin-product-table admin-orders-table">
            <thead><tr><th>ORDER</th><th>CUSTOMER</th><th>TOTAL</th><th>PAYMENT</th><th>FULFILMENT</th><th>DATE</th><th><span className="admin-visually-hidden">Actions</span></th></tr></thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td><strong>{order.orderNumber}</strong><small className="admin-order-product">{order.quantity} × {order.productName}</small></td>
                  <td><strong>{order.customerName}</strong><small className="admin-order-customer">{order.customerEmail || order.customerPhone}</small></td>
                  <td><strong>{inr(order.total)}</strong></td>
                  <td><span className={`admin-data-status status-${order.paymentStatus.toLowerCase()}`}>{order.paymentStatus}</span></td>
                  <td><span className="admin-category-pill">{order.orderStatus}</span></td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td><div className="admin-row-actions"><button type="button" onClick={() => { setEditingOrder(order); setDialogOpen(true); }}>Edit</button><button type="button" aria-label={`Delete ${order.orderNumber}`} onClick={() => deleteOrder(order)}>Delete</button></div></td>
                </tr>
              ))}
              {!filteredOrders.length && <tr><td colSpan="7"><div className="admin-no-results"><ShoppingBag size={23} /><b>{orders.length ? "No matching orders" : "No orders yet"}</b><span>{orders.length ? "Change your search or status filter." : "Use Add order to enter an owner-managed order."}</span></div></td></tr>}
            </tbody>
          </table>
        </div>
      </section>
      {dialogOpen && <OrderDialog key={editingOrder?.id || "new-order"} order={editingOrder} products={products} onClose={() => { setDialogOpen(false); setEditingOrder(null); }} onSave={saveOrder} />}
    </section>
  );
}

export function CustomersManager({ customers }) {
  const [query, setQuery] = useState("");
  const filtered = customers.map((customer) => ({
    ...customer,
    key: (customer.email || customer.phone || customer.name).toLowerCase(),
  })).filter((customer) =>
    `${customer.name} ${customer.email} ${customer.phone}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <section className="admin-data-page">
      <div className="admin-page-heading">
        <div><span className="admin-overline">CUSTOMER DIRECTORY</span><h1>Customers<span>.</span></h1><p>Customer details are summarized from manually entered orders.</p></div>
      </div>
      <section className="admin-panel admin-data-panel">
        <div className="admin-products-toolbar">
          <label className="admin-search"><Search size={18} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, email, phone..." aria-label="Search customers" /></label>
          <span className="admin-results-count">{filtered.length} customers</span>
        </div>
        <div className="admin-table-scroll">
          <table className="admin-product-table">
            <thead><tr><th>CUSTOMER</th><th>CONTACT</th><th>ORDERS</th><th>PAID TOTAL</th><th>LAST ORDER</th></tr></thead>
            <tbody>
              {filtered.map((customer) => (
                <tr key={customer.key}>
                  <td><strong>{customer.name}</strong></td>
                  <td><span className="admin-customer-contact">{customer.email || "—"}</span><small className="admin-order-customer">{customer.phone || "—"}</small></td>
                  <td>{customer.orderCount}</td>
                  <td><strong>{inr(customer.spend)}</strong></td>
                  <td>{new Date(customer.lastOrder).toLocaleDateString()}</td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan="5"><div className="admin-no-results"><Eye size={23} /><b>No customer records yet</b><span>Customers appear after you add orders with their contact details.</span></div></td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}

export function CategoriesManager({ categories, products, onCategoriesChange }) {
  const [categoryName, setCategoryName] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const addCategory = async (event) => {
    event.preventDefault();
    const name = categoryName.trim();
    if (!name) return;
    if (categories.some((category) => category.toLowerCase() === name.toLowerCase())) {
      setError("That category already exists.");
      return;
    }
    try {
      await onCategoriesChange([...categories, name].sort((a, b) => a.localeCompare(b)));
    } catch (saveError) {
      setError(saveError.message || "The category could not be saved.");
      return;
    }
    setCategoryName("");
    setError("");
    setNotice("Category added.");
  };

  const deleteCategory = async (category) => {
    const usageCount = products.filter((product) => product.category === category).length;
    if (usageCount) {
      setNotice(`Move ${usageCount} product${usageCount === 1 ? "" : "s"} out of ${category} before deleting it.`);
      return;
    }
    if (!window.confirm(`Delete the ${category} category?`)) return;
    try {
      await onCategoriesChange(categories.filter((item) => item !== category));
      setNotice("Category deleted.");
    } catch (saveError) {
      setNotice(`Category could not be deleted: ${saveError.message}`);
    }
  };

  return (
    <section className="admin-data-page">
      <div className="admin-page-heading">
        <div><span className="admin-overline">PRODUCT ORGANIZATION</span><h1>Categories<span>.</span></h1><p>Manage the categories available to products.</p></div>
      </div>
      <div className="admin-local-note"><CircleAlert size={18} /><span>Categories are saved in the backend. Categories assigned to products cannot be deleted until those products are moved.</span></div>
      {notice && <div className="admin-notice" role="status">{notice}<button type="button" aria-label="Dismiss notification" onClick={() => setNotice("")}><X size={17} /></button></div>}
      <section className="admin-panel admin-category-manager">
        <form className="admin-category-form" onSubmit={addCategory}>
          <label htmlFor="admin-category-name">New category</label>
          <input id="admin-category-name" value={categoryName} onChange={(event) => { setCategoryName(event.target.value); setError(""); }} maxLength="50" placeholder="For example, Festive Wear" required />
          <button className="admin-primary-button" type="submit"><Plus size={18} /> Add category</button>
        </form>
        {error && <p className="admin-form-error" role="alert">{error}</p>}
        <div className="admin-category-list">
          {categories.map((category) => {
            const count = products.filter((product) => product.category === category).length;
            return (
              <div className="admin-category-row" key={category}>
                <span><strong>{category}</strong><small>{count} {count === 1 ? "product" : "products"}</small></span>
                <button type="button" className="admin-category-delete" onClick={() => deleteCategory(category)} aria-label={`Delete ${category} category`} disabled={count > 0}><Trash2 size={18} /> Delete</button>
              </div>
            );
          })}
        </div>
      </section>
    </section>
  );
}
