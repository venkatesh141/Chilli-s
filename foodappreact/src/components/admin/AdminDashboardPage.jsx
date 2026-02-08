import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

import { Pie, Line } from 'react-chartjs-2';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

const AdminDashboardPage = () => {
  const { ErrorDisplay, showError } = useError();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    activeCustomers: 0,
    menu: 0,
    recentOrders: [],
    orderStatusDistribution: {},
    revenueData: [],
    popularItems: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const ordersRes = await ApiService.getAllOrders();
      const menuRes = await ApiService.getAllMenus();
      const payRes = await ApiService.getAllPayments();
      const custRes = await ApiService.countTotalActiveCustomers();

      if (ordersRes.statusCode === 200) {
        const orders = ordersRes.data.content;
        const payments = payRes.data;

        const statusCounts = {};
        const itemCounts = {};

        orders.forEach(o => {
          statusCounts[o.orderStatus] = (statusCounts[o.orderStatus] || 0) + 1;
          o.orderItems.forEach(i => {
            itemCounts[i.menu.name] =
              (itemCounts[i.menu.name] || 0) + i.quantity;
          });
        });

        setStats({
          totalOrders: orders.length,
          totalRevenue: payments.reduce(
            (s, p) => p.paymentStatus === 'COMPLETED' ? s + p.amount : s, 0),
          activeCustomers: custRes.data,
          menu: menuRes.data.length,
          recentOrders: orders.slice(0, 5),
          orderStatusDistribution: statusCounts,
          revenueData: Array(12).fill(0).map((_, m) =>
            payments.filter(p =>
              p.paymentStatus === 'COMPLETED' &&
              new Date(p.paymentDate).getMonth() === m
            ).reduce((s, p) => s + p.amount, 0)
          ),
          popularItems: Object.entries(itemCounts).sort((a,b)=>b[1]-a[1]).slice(0,5)
        });
      }
    } catch (e) {
      showError(e.message);
    }
  };

  const statusPill = (status) => ({
    padding: '6px 12px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 700,
    color: '#fff',
    background:
      status === 'DELIVERED' ? '#22c55e' :
      status === 'INITIALIZED' ? '#facc15' :
      status === 'CONFIRMED' ? '#60a5fa' :
      status === 'ON_THE_WAY' ? '#a78bfa' :
      '#ef4444'
  });

  return (
    <div style={{ padding: '28px' }}>
      <ErrorDisplay />

      <h2 style={{ fontWeight: 800, marginBottom: '24px' }}>
        Dashboard Overview
      </h2>

      {/* STATS */}
      <div style={grid4}>
        {[
          ['Total Orders', stats.totalOrders],
          ['Total Revenue', `$${stats.totalRevenue.toFixed(2)}`],
          ['Active Customers', stats.activeCustomers],
          ['Menu Items', stats.menu]
        ].map(([t,v],i)=>(
          <div key={i} style={statCard}>
            <span style={{opacity:.8}}>{t}</span>
            <h2 style={{marginTop:'6px'}}>{v}</h2>
          </div>
        ))}
      </div>

      {/* CHARTS */}
      <div style={grid2}>
        <Card title="Monthly Revenue">
          <Line data={{
            labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
            datasets:[{data:stats.revenueData,borderColor:'#6366f1',tension:.4}]
          }} />
        </Card>

        <Card title="Order Status">
          <Pie data={{
            labels:Object.keys(stats.orderStatusDistribution),
            datasets:[{data:Object.values(stats.orderStatusDistribution),
              backgroundColor:['#22c55e','#60a5fa','#facc15','#a78bfa','#ef4444']}]
          }} />
        </Card>
      </div>

      {/* TABLES */}
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:'24px' }}>
        <Card title="Recent Orders">
          <table style={table}>
            <thead>
              <tr>
                <th>ID</th><th>Date</th><th>Customer</th>
                <th>Amount</th><th>Status</th><th></th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map(o=>(
                <tr key={o.id}>
                  <td>#{o.id}</td>
                  <td>{new Date(o.orderDate).toLocaleDateString()}</td>
                  <td>{o.user?.name}</td>
                  <td>${o.totalAmount.toFixed(2)}</td>
                  <td><span style={statusPill(o.orderStatus)}>{o.orderStatus}</span></td>
                  <td>
                    <button
                      onClick={()=>navigate(`/admin/orders/${o.id}`)}
                      style={viewBtn}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="Most Popular Items">
          <table style={table}>
            <thead>
              <tr><th>Item</th><th>Orders</th></tr>
            </thead>
            <tbody>
              {stats.popularItems.map(([n,c])=>(
                <tr key={n}>
                  <td>{n}</td>
                  <td style={{fontWeight:700}}>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
};

/* ---------------- styles ---------------- */

const grid4 = {
  display:'grid',
  gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',
  gap:'20px',
  marginBottom:'28px'
};

const grid2 = {
  display:'grid',
  gridTemplateColumns:'repeat(auto-fit,minmax(360px,1fr))',
  gap:'24px',
  marginBottom:'28px'
};

const statCard = {
  padding:'22px',
  borderRadius:'20px',
  background:'linear-gradient(135deg,#667eea,#764ba2)',
  color:'#fff',
  boxShadow:'0 20px 40px rgba(0,0,0,.3)'
};

const Card = ({title, children}) => (
  <div style={{
    background:'#fff',
    borderRadius:'24px',
    padding:'22px',
    boxShadow:'0 20px 50px rgba(0,0,0,.2)'
  }}>
    <h4 style={{marginBottom:'16px'}}>{title}</h4>
    {children}
  </div>
);

const table = {
  width:'100%',
  borderCollapse:'collapse'
};

const viewBtn = {
  padding:'8px 14px',
  borderRadius:'12px',
  border:'none',
  fontWeight:700,
  background:'#6366f1',
  color:'#fff',
  cursor:'pointer'
};

export default AdminDashboardPage;
