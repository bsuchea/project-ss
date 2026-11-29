<template>
  <div class="dashboard">
    <section class="page-heading">
      <div>
        <p class="eyebrow">Saturday, November 29</p>
        <h1>Good morning, Cynthia</h1>
        <p>Here is what is happening in your store today.</p>
      </div>
      <div class="heading-actions">
        <button class="secondary-button" type="button">
          <svg viewBox="0 0 24 24"><path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14"/></svg>
          Export
        </button>
        <RouterLink :to="{ name: 'products-create' }" class="primary-button">
          <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
          Add product
        </RouterLink>
      </div>
    </section>

    <section class="metrics-grid" aria-label="Today overview">
      <article class="metric-card">
        <div class="metric-top">
          <span class="metric-icon blue"><svg viewBox="0 0 24 24"><path d="M4 7h16v12H4V7Zm3-3h10v3H7V4Zm3 9h4"/></svg></span>
          <span class="trend up">+12.5%</span>
        </div>
        <p>Net sales</p>
        <h2>$12,846.40</h2>
        <small>vs. $11,420 yesterday</small>
      </article>
      <article class="metric-card">
        <div class="metric-top">
          <span class="metric-icon purple"><svg viewBox="0 0 24 24"><path d="M3 6h18v12H3V6Zm2 2v8h14V8H5Zm4 2h6v4H9v-4Z"/></svg></span>
          <span class="trend up">+8.2%</span>
        </div>
        <p>Transactions</p>
        <h2>248</h2>
        <small>31.6 avg. basket size</small>
      </article>
      <article class="metric-card">
        <div class="metric-top">
          <span class="metric-icon green"><svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm13 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>
          <span class="trend up">+5.1%</span>
        </div>
        <p>Customers</p>
        <h2>186</h2>
        <small>42 new customers</small>
      </article>
      <article class="metric-card">
        <div class="metric-top">
          <span class="metric-icon orange"><svg viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></span>
          <span class="trend down">-2.4%</span>
        </div>
        <p>Profit</p>
        <h2>$3,284.20</h2>
        <small>25.6% profit margin</small>
      </article>
    </section>

    <section class="dashboard-grid">
      <article class="panel sales-panel">
        <div class="panel-header">
          <div>
            <h3>Sales overview</h3>
            <p>Revenue performance</p>
          </div>
          <select aria-label="Sales chart period">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
        </div>
        <div class="chart-summary">
          <strong>$48,392</strong>
          <span class="trend up">+10.8%</span>
        </div>
        <div class="chart" aria-label="Sales chart for the last seven days">
          <div class="chart-y-axis"><span>$10k</span><span>$7k</span><span>$5k</span><span>$2k</span><span>$0</span></div>
          <div class="chart-area">
            <div class="grid-lines"><i></i><i></i><i></i><i></i><i></i></div>
            <svg viewBox="0 0 700 220" preserveAspectRatio="none" role="img">
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#5b67f1" stop-opacity=".22"/>
                  <stop offset="100%" stop-color="#5b67f1" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path class="area" d="M0 168 C70 160 85 120 125 132 C175 148 195 96 245 108 C300 122 320 58 370 78 C420 98 445 46 495 64 C545 82 580 36 620 48 C650 56 675 28 700 38 L700 220 L0 220 Z"/>
              <path class="line" d="M0 168 C70 160 85 120 125 132 C175 148 195 96 245 108 C300 122 320 58 370 78 C420 98 445 46 495 64 C545 82 580 36 620 48 C650 56 675 28 700 38"/>
              <circle cx="495" cy="64" r="5"/>
            </svg>
            <div class="chart-x-axis"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
          </div>
        </div>
      </article>

      <article class="panel top-products">
        <div class="panel-header">
          <div>
            <h3>Top products</h3>
            <p>By revenue today</p>
          </div>
          <button class="more-button" type="button" aria-label="More options">•••</button>
        </div>
        <div class="product-list">
          <div class="product-row">
            <div class="product-thumb coffee">☕</div>
            <div class="product-info"><strong>Cappuccino</strong><span>84 sold</span></div>
            <strong>$1,260</strong>
          </div>
          <div class="product-row">
            <div class="product-thumb croissant">🥐</div>
            <div class="product-info"><strong>Butter Croissant</strong><span>72 sold</span></div>
            <strong>$864</strong>
          </div>
          <div class="product-row">
            <div class="product-thumb tea">🍵</div>
            <div class="product-info"><strong>Matcha Latte</strong><span>58 sold</span></div>
            <strong>$754</strong>
          </div>
          <div class="product-row">
            <div class="product-thumb sandwich">🥪</div>
            <div class="product-info"><strong>Chicken Sandwich</strong><span>41 sold</span></div>
            <strong>$615</strong>
          </div>
        </div>
      </article>

      <article class="panel orders-panel">
        <div class="panel-header">
          <div>
            <h3>Recent orders</h3>
            <p>Latest store transactions</p>
          </div>
          <button class="text-button" type="button">View all</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Order</th><th>Customer</th><th>Type</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>#ORD-2481</td><td><span class="customer-avatar">JM</span>James Miller</td><td>Walk-in</td><td>$86.40</td><td><span class="status paid">Paid</span></td></tr>
              <tr><td>#ORD-2480</td><td><span class="customer-avatar peach">SA</span>Sophia Adams</td><td>Delivery</td><td>$124.80</td><td><span class="status paid">Paid</span></td></tr>
              <tr><td>#ORD-2479</td><td><span class="customer-avatar green-avatar">RK</span>Robert King</td><td>Walk-in</td><td>$42.50</td><td><span class="status pending">Pending</span></td></tr>
              <tr><td>#ORD-2478</td><td><span class="customer-avatar blue-avatar">EC</span>Emma Clark</td><td>Takeaway</td><td>$68.20</td><td><span class="status paid">Paid</span></td></tr>
            </tbody>
          </table>
        </div>
      </article>

      <article class="panel stock-panel">
        <div class="panel-header">
          <div>
            <h3>Low stock</h3>
            <p>Needs your attention</p>
          </div>
          <span class="alert-count">5</span>
        </div>
        <div class="stock-list">
          <div class="stock-row"><span class="stock-icon">☕</span><div><strong>Arabica Beans</strong><span>8 units left</span></div><div class="stock-bar"><i style="width: 28%"></i></div></div>
          <div class="stock-row"><span class="stock-icon milk">🥛</span><div><strong>Oat Milk</strong><span>12 units left</span></div><div class="stock-bar"><i style="width: 38%"></i></div></div>
          <div class="stock-row"><span class="stock-icon cup">🥤</span><div><strong>Paper Cups</strong><span>24 units left</span></div><div class="stock-bar"><i style="width: 48%"></i></div></div>
        </div>
        <button class="stock-button" type="button">View inventory</button>
      </article>
    </section>
  </div>
</template>
