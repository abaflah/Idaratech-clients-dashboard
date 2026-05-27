// ============================================================
// app.js — منطق الداشبورد التفاعلي
// ============================================================

(function() {
  'use strict';

  const DATA = window.DASHBOARD_DATA;
  const EMPS = DATA.employees;
  const PKG = DATA.packagesByEmp;
  const SUB = DATA.subscriptionsByEmp;
  const NOTION_URL = DATA.meta.sourceUrl;

  // ألوان الرسوم البيانية
  function isDark() { return window.matchMedia('(prefers-color-scheme: dark)').matches; }
  const COLORS = {
    active: '#1D9E75',
    inactive: '#C84A4A',
    pkg: ['#2d5a4f', '#4A3FA8', '#B97A12', '#8a8a85', '#D4537E'],
    sub: ['#185FA5', '#D85A30', '#0F6E56', '#534AB7', '#5F5E5A', '#A32D2D', '#BA7517']
  };

  // حالة التطبيق
  const state = {
    filter: 'all',
    selectedEmp: null,
    charts: { dist: null, pkg: null, sub: null }
  };

  // ============================================================
  // أدوات مساعدة
  // ============================================================
  const fmt = (n) => new Intl.NumberFormat('en-US').format(Math.round(n));
  const pct = (n, total) => total > 0 ? Math.round((n / total) * 100) : 0;

  function getCount(emp) {
    if (state.filter === 'Active') return emp.active;
    if (state.filter === 'Inactive') return emp.inactive;
    return emp.active + emp.inactive;
  }

  function aggregate(map) {
    const totals = {};
    EMPS.forEach(e => {
      const d = map[e.id] || {};
      Object.entries(d).forEach(([k, v]) => {
        totals[k] = (totals[k] || 0) + v;
      });
    });
    return totals;
  }

  function setLastUpdate() {
    const el = document.getElementById('lastUpdate');
    if (el && DATA.meta.lastSync) {
      const d = new Date(DATA.meta.lastSync);
      el.textContent = 'آخر تحديث: ' + d.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
    }
  }

  // ============================================================
  // أزرار الإجراءات
  // ============================================================
  function svgIcon(name) {
    const icons = {
      external: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>',
      close: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
      warn: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
    };
    return icons[name] || '';
  }

  // ============================================================
  // عرض البطاقات الإحصائية
  // ============================================================
  function renderMetrics() {
    const totalA = EMPS.reduce((s, e) => s + e.active, 0);
    const totalI = EMPS.reduce((s, e) => s + e.inactive, 0);
    const total = totalA + totalI + DATA.unassigned;
    const revenue = EMPS.reduce((s, e) => s + e.revenue, 0);

    document.getElementById('mTotal').textContent = fmt(total);
    document.getElementById('mActive').textContent = fmt(totalA);
    document.getElementById('mInactive').textContent = fmt(totalI);
    document.getElementById('mRevenue').textContent = fmt(revenue);
    document.getElementById('mActivePct').textContent = pct(totalA, total);
    document.getElementById('mInactivePct').textContent = pct(totalI, total);
  }

  // ============================================================
  // عرض جدول الموظفين
  // ============================================================
  function renderList() {
    const list = document.getElementById('empList');
    const sorted = [...EMPS].sort((a, b) => getCount(b) - getCount(a));
    list.innerHTML = sorted.map((e, i) => {
      const total = e.active + e.inactive;
      const aPct = total > 0 ? (e.active / total) * 100 : 0;
      const sel = state.selectedEmp === e.id ? 'selected' : '';
      return `
        <div class="emp-row ${sel}" data-id="${e.id}">
          <div class="emp-num">${i + 1}</div>
          <div class="emp-info">
            <div class="name">${e.name}</div>
            <div class="emp-bar">
              <div class="emp-bar-a" style="width: ${aPct}%;"></div>
              <div class="emp-bar-i" style="width: ${100 - aPct}%;"></div>
            </div>
          </div>
          <div class="emp-stat active">${e.active}</div>
          <div class="emp-stat inactive">${e.inactive}</div>
          <div class="emp-stat total">${total}</div>
          <div class="emp-stat rev">${fmt(e.revenue)}</div>
        </div>
      `;
    }).join('');

    list.querySelectorAll('.emp-row').forEach(row => {
      row.addEventListener('click', () => {
        state.selectedEmp = state.selectedEmp === row.dataset.id ? null : row.dataset.id;
        renderList();
        renderDetail();
        renderPieCharts();
      });
    });
  }

  // ============================================================
  // عرض تفاصيل الموظف
  // ============================================================
  function renderDetail() {
    const box = document.getElementById('empDetail');
    if (!state.selectedEmp) {
      box.innerHTML = `
        <div class="detail-empty">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"></circle><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"></path></svg>
          اختر موظفاً من القائمة لعرض تفاصيله
        </div>
      `;
      return;
    }

    const emp = EMPS.find(e => e.id === state.selectedEmp);
    const total = emp.active + emp.inactive;
    const initial = emp.name.charAt(0);

    box.innerHTML = `
      <div class="detail-head">
        <div class="avatar">${initial}</div>
        <div>
          <div class="detail-name">${emp.name}</div>
          <div class="detail-email">${emp.email}</div>
        </div>
        <button class="close-btn" onclick="window.__closeDetail()">${svgIcon('close')}</button>
      </div>
      <div class="detail-grid">
        <div class="mini-stat"><div class="lbl">إجمالي العملاء</div><div class="val">${total}</div></div>
        <div class="mini-stat"><div class="lbl">الإيرادات</div><div class="val">${fmt(emp.revenue)}</div></div>
        <div class="mini-stat"><div class="lbl">عملاء نشطون</div><div class="val active">${emp.active}</div></div>
        <div class="mini-stat"><div class="lbl">عملاء غير نشطين</div><div class="val inactive">${emp.inactive}</div></div>
      </div>
      ${emp.remaining > 0 ? `
        <div class="warn-banner">
          ${svgIcon('warn')}
          <span>مبالغ متبقية للتحصيل: <strong style="font-family: var(--font-en);">${fmt(emp.remaining)}</strong> ريال</span>
        </div>
      ` : ''}
      <a class="btn btn-primary" style="width: 100%; justify-content: center;" href="${NOTION_URL}" target="_blank" rel="noopener">
        ${svgIcon('external')}
        فتح عملاء ${emp.name.split(' ')[0]} في Notion
      </a>
    `;
  }

  window.__closeDetail = function() {
    state.selectedEmp = null;
    renderList();
    renderDetail();
    renderPieCharts();
  };

  // ============================================================
  // الرسم البياني الرئيسي
  // ============================================================
  function renderDistChart() {
    const sorted = [...EMPS].sort((a, b) => getCount(b) - getCount(a));
    const labels = sorted.map(e => e.name);
    const active = sorted.map(e => state.filter === 'Inactive' ? 0 : e.active);
    const inactive = sorted.map(e => state.filter === 'Active' ? 0 : e.inactive);
    const tickColor = isDark() ? '#8a8a85' : '#4a4a47';
    const gridColor = isDark() ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

    if (state.charts.dist) state.charts.dist.destroy();
    state.charts.dist = new Chart(document.getElementById('distChart'), {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          { label: 'نشط', data: active, backgroundColor: COLORS.active, borderRadius: 4, borderWidth: 0 },
          { label: 'غير نشط', data: inactive, backgroundColor: COLORS.inactive, borderRadius: 4, borderWidth: 0 }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { stacked: true, beginAtZero: true, ticks: { color: tickColor, font: { family: "'Inter', sans-serif" } }, grid: { color: gridColor } },
          y: { stacked: true, ticks: { color: tickColor, font: { family: "'IBM Plex Sans Arabic', sans-serif", size: 12 } }, grid: { display: false } }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: isDark() ? '#1a1a1a' : '#ffffff',
            titleColor: isDark() ? '#f5f5f0' : '#1a1a1a',
            bodyColor: isDark() ? '#c5c5c0' : '#4a4a47',
            borderColor: isDark() ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.14)',
            borderWidth: 1,
            padding: 10,
            titleFont: { family: "'IBM Plex Sans Arabic', sans-serif" },
            bodyFont: { family: "'IBM Plex Sans Arabic', sans-serif" }
          }
        },
        onClick: (evt, els) => {
          if (els.length > 0) {
            const emp = sorted[els[0].index];
            state.selectedEmp = state.selectedEmp === emp.id ? null : emp.id;
            renderList();
            renderDetail();
            renderPieCharts();
          }
        }
      }
    });
  }

  // ============================================================
  // الرسوم البيانية الدائرية
  // ============================================================
  function renderPieCharts() {
    const pkgData = state.selectedEmp ? (PKG[state.selectedEmp] || {}) : aggregate(PKG);
    const subData = state.selectedEmp ? (SUB[state.selectedEmp] || {}) : aggregate(SUB);

    const subText = state.selectedEmp ? `لـ ${EMPS.find(e => e.id === state.selectedEmp).name}` : 'على كامل القاعدة';
    document.getElementById('pkgSub').textContent = subText;
    document.getElementById('subSub').textContent = subText;
    document.getElementById('distTitle').textContent = state.selectedEmp
      ? `تفاصيل: ${EMPS.find(e => e.id === state.selectedEmp).name}`
      : 'رسم بياني — توزيع العملاء';

    renderPie('pkgChart', 'pkgLegend', pkgData, COLORS.pkg);
    renderPie('subChart', 'subLegend', subData, COLORS.sub);
  }

  function renderPie(canvasId, legendId, data, palette) {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const total = values.reduce((s, v) => s + v, 0);

    const chartKey = canvasId === 'pkgChart' ? 'pkg' : 'sub';
    if (state.charts[chartKey]) state.charts[chartKey].destroy();

    state.charts[chartKey] = new Chart(document.getElementById(canvasId), {
      type: 'doughnut',
      data: {
        labels: keys,
        datasets: [{
          data: values,
          backgroundColor: palette,
          borderWidth: 2,
          borderColor: isDark() ? '#242422' : '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: isDark() ? '#1a1a1a' : '#ffffff',
            titleColor: isDark() ? '#f5f5f0' : '#1a1a1a',
            bodyColor: isDark() ? '#c5c5c0' : '#4a4a47',
            borderColor: isDark() ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.14)',
            borderWidth: 1,
            padding: 10,
            titleFont: { family: "'IBM Plex Sans Arabic', sans-serif" },
            bodyFont: { family: "'IBM Plex Sans Arabic', sans-serif" },
            callbacks: {
              label: (c) => `${c.label}: ${c.parsed} (${pct(c.parsed, total)}%)`
            }
          }
        }
      }
    });

    document.getElementById(legendId).innerHTML = keys.map((k, i) =>
      `<span><span class="sw" style="background: ${palette[i % palette.length]};"></span>${k} <strong style="font-family: var(--font-en);">${values[i]}</strong></span>`
    ).join('');
  }

  // ============================================================
  // الفلاتر (تابات)
  // ============================================================
  function setupTabs() {
    document.querySelectorAll('.tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.filter = btn.dataset.filter;
        renderList();
        renderDistChart();
      });
    });
  }

  // ============================================================
  // إعادة الرسم عند تغيير الوضع الداكن
  // ============================================================
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      renderDistChart();
      renderPieCharts();
    });
  }

  // ============================================================
  // بدء التشغيل
  // ============================================================
  function init() {
    setLastUpdate();
    renderMetrics();
    renderList();
    renderDistChart();
    renderPieCharts();
    setupTabs();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
