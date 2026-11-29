<template>
  <div class="app-shell">
    <aside :class="['sidebar', { 'sidebar-open': sidebarOpen }]">
      <div class="brand">
        <div class="brand-mark">P</div>
        <div>
          <strong>POSPRO</strong>
          <span>Store Management</span>
        </div>
      </div>

      <nav class="nav-menu" aria-label="Main navigation">
        <RouterLink :to="{ name: 'dashboard' }" class="nav-link" active-class="active">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v6h8V3h-8Z"/></svg>
          <span>Dashboard</span>
        </RouterLink>
        <RouterLink :to="{ name: 'products' }" class="nav-link" active-class="active">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8l-9-5-9 5 9 5 9-5ZM3 10v8l9 5 9-5v-8l-9 5-9-5Z"/></svg>
          <span>Products</span>
        </RouterLink>
        <RouterLink :to="{ name: 'categories' }" class="nav-link" active-class="active">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z"/></svg>
          <span>Categories</span>
        </RouterLink>
        <RouterLink :to="{ name: 'reports' }" class="nav-link" active-class="active">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10h4v10H4Zm6 0V4h4v16h-4Zm6 0v-7h4v7h-4Z"/></svg>
          <span>Sales Reports</span>
        </RouterLink>
        <RouterLink :to="{ name: 'finance' }" class="nav-link" active-class="active">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3V6Zm2 2v8h14V8H5Zm2 2h6v4H7v-4Z"/></svg>
          <span>Finance</span>
        </RouterLink>
      </nav>

      <div class="sidebar-footer">
        <button class="store-button" type="button">
          <span class="store-avatar">NS</span>
          <span>
            <strong>North Store</strong>
            <small>Store 01</small>
          </span>
          <span class="chevron">›</span>
        </button>
      </div>
    </aside>

    <button v-if="sidebarOpen" class="sidebar-backdrop" aria-label="Close menu" @click="sidebarOpen = false"></button>

    <div class="main-area">
      <header class="topbar">
        <div class="topbar-left">
          <button class="menu-button" type="button" aria-label="Open menu" @click="sidebarOpen = true">
            <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
          <div class="search-box">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
            <input type="search" placeholder="Search products, orders, customers..." aria-label="Search">
          </div>
        </div>
        <div class="topbar-actions">
          <button class="icon-button" type="button" aria-label="Notifications">
            <svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></svg>
            <span class="notification-dot"></span>
          </button>
          <div class="profile">
            <div class="profile-avatar">CW</div>
            <div class="profile-copy">
              <strong>Cynthia Watts</strong>
              <span>Administrator</span>
            </div>
          </div>
        </div>
      </header>

      <main class="page-content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const sidebarOpen = ref(false)
</script>
