import confetti from 'canvas-confetti';

const FEATURE_DATA = {
  invoicing: {
    title: "Invoicing",
    subtitle: "Manage all payments in one place. Get paid faster for your services from clients locally and abroad.",
    buttonText: "Create Invoice",
    icon: "📄",
    cardBgClass: "bg-[#7DD3FC] text-slate-950 border-sky-300",
    topStackBgClass: "bg-[#BAE6FD]",
    btnClass: "bg-slate-950 hover:bg-slate-800 text-white",
    mockup: `
      <div class="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-white/80 space-y-4">
        <div class="flex justify-between items-center pb-3 border-b border-slate-100">
          <div>
            <div class="text-[11px] text-slate-500 font-mono">INVOICE #INV-2026-004</div>
            <div class="font-bold text-slate-900 text-sm">UI/UX Product Consulting</div>
          </div>
          <span class="bg-sky-100 text-sky-900 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase">PAID</span>
        </div>
        <div class="text-3xl font-black font-mono text-slate-950">$1,450.00</div>
        <div class="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-100">
          <div class="flex justify-between"><span>Client:</span> <span class="font-bold text-slate-900">Global Tech Studio (London)</span></div>
          <div class="flex justify-between"><span>Payout Gateway:</span> <span class="font-mono text-slate-900">Stripe Direct Settlement</span></div>
        </div>
      </div>
    `
  },
  storefront: {
    title: "Digital Storefront",
    subtitle: "Sell e-books, video courses, downloadable assets, and structured learning tracks with zero checkout friction.",
    buttonText: "Launch Digital Store",
    icon: "🛍️",
    cardBgClass: "bg-[#38BDF8] text-slate-950 border-sky-400",
    topStackBgClass: "bg-[#7DD3FC]",
    btnClass: "bg-slate-950 hover:bg-slate-800 text-lightblue font-bold",
    mockup: `
      <div class="bg-slate-950 text-white rounded-2xl p-6 shadow-2xl border border-slate-800 space-y-4">
        <div class="flex justify-between items-center pb-3 border-b border-slate-800">
          <div class="text-xs font-mono text-lightblue">LIVE STOREFRONT</div>
          <span class="bg-lightblue text-slate-950 text-[10px] font-bold px-2.5 py-0.5 rounded-full">ACTIVE</span>
        </div>
        <div class="space-y-3">
          <div class="p-3.5 bg-slate-900 rounded-xl border border-slate-800 flex justify-between items-center">
            <div>
              <div class="font-bold text-sm text-white">Mastering UI/UX Masterclass</div>
              <div class="text-[11px] text-slate-400">128 sales • 4.9 ★</div>
            </div>
            <div class="font-mono font-bold text-lightblue text-sm">NGN 45,000</div>
          </div>
          <div class="p-3.5 bg-slate-900 rounded-xl border border-slate-800 flex justify-between items-center">
            <div>
              <div class="font-bold text-sm text-white">African Creator E-Book</div>
              <div class="text-[11px] text-slate-400">340 downloads</div>
            </div>
            <div class="font-mono font-bold text-lightblue text-sm">$25.00</div>
          </div>
        </div>
      </div>
    `
  },
  bookings: {
    title: "Event Ticketing & Bookings",
    subtitle: "Create, manage, and sell tickets for in-person and virtual events with instant offline QR gate scanning.",
    buttonText: "Create Event Ticket",
    icon: "🎟️",
    cardBgClass: "bg-[#E0F2FE] text-slate-950 border-sky-200",
    topStackBgClass: "bg-[#38BDF8]",
    btnClass: "bg-slate-950 hover:bg-slate-800 text-white",
    mockup: `
      <div class="bg-white text-slate-950 rounded-2xl p-6 shadow-2xl border border-sky-100 space-y-4">
        <div class="flex justify-between items-start pb-3 border-b border-slate-100">
          <div>
            <span class="bg-sky-100 text-sky-900 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">VIP PASS</span>
            <h5 class="font-bold text-base text-slate-950 mt-2">Tech Founders Summit 2026</h5>
          </div>
          <div class="w-10 h-10 bg-slate-950 text-lightblue rounded-xl flex items-center justify-center text-lg">📱</div>
        </div>
        <div class="p-3 bg-sky-50 rounded-xl text-xs space-y-1 text-slate-700">
          <div><strong>Attendee:</strong> Ngozi Okafor</div>
          <div><strong>Gate Status:</strong> QR Verified (0.8s)</div>
        </div>
      </div>
    `
  },
  portfolio: {
    title: "Portfolio Creator",
    subtitle: "A no-code personal portfolio website builder designed for designers, developers, writers, and consultants.",
    buttonText: "Build My Portfolio",
    icon: "🎨",
    cardBgClass: "bg-[#BAE6FD] text-slate-950 border-sky-300",
    topStackBgClass: "bg-[#E0F2FE]",
    btnClass: "bg-slate-950 hover:bg-slate-800 text-white",
    mockup: `
      <div class="bg-slate-950 text-white rounded-2xl p-6 shadow-2xl border border-slate-800 space-y-3">
        <div class="flex items-center gap-3">
          <img src="/assets/creator_chidi.jpg" class="w-11 h-11 rounded-xl object-cover border-2 border-lightblue" />
          <div>
            <div class="font-bold text-sm text-white">Chidi Mensah</div>
            <div class="text-[11px] text-lightblue font-mono">chidi.stableverse.co</div>
          </div>
        </div>
        <div class="p-3 bg-slate-900 rounded-xl text-xs text-slate-300">
          Senior UX Lead specializing in Fintech & Creator Economy tools across West Africa.
        </div>
      </div>
    `
  },
  inventory: {
    title: "Business Inventory",
    subtitle: "Lightweight product and stock management for digital-first businesses that handle physical merch.",
    buttonText: "Open Stock Hub",
    icon: "📦",
    cardBgClass: "bg-[#E0F2FE] text-slate-950 border-sky-200",
    topStackBgClass: "bg-[#BAE6FD]",
    btnClass: "bg-slate-950 hover:bg-slate-800 text-white",
    mockup: `
      <div class="bg-white text-slate-950 rounded-2xl p-6 shadow-2xl border border-sky-100 space-y-3">
        <div class="text-xs font-mono text-slate-500 font-bold">STOCK TRACKER</div>
        <div class="space-y-2 text-xs">
          <div class="p-3 bg-slate-50 rounded-xl flex justify-between items-center">
            <span>SKU-9021: Creator Hoodie</span>
            <span class="font-mono font-bold text-slate-950">45 Units</span>
          </div>
          <div class="p-3 bg-red-50 text-red-900 rounded-xl flex justify-between items-center font-bold">
            <span>SKU-9022: Physical Journal</span>
            <span class="font-mono">3 Units (LOW STOCK)</span>
          </div>
        </div>
      </div>
    `
  },
  jobs: {
    title: "Remote Jobs Board",
    subtitle: "Discover and apply for vetted remote tech roles across Africa and global markets with salary transparency.",
    buttonText: "View Remote Jobs",
    icon: "💼",
    cardBgClass: "bg-[#38BDF8] text-slate-950 border-sky-400",
    topStackBgClass: "bg-[#BAE6FD]",
    btnClass: "bg-slate-950 hover:bg-slate-900 text-white",
    mockup: `
      <div class="bg-slate-950 text-white rounded-2xl p-6 shadow-2xl border border-slate-800 space-y-3">
        <div class="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
          <div class="flex justify-between items-center">
            <div class="font-bold text-sm text-white">Senior Product Designer</div>
            <span class="bg-lightblue text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-full">EASY APPLY</span>
          </div>
          <div class="text-[11px] text-slate-400">Global FinTech • 100% Remote</div>
          <div class="font-mono text-lightblue font-bold text-xs pt-1">$80,000 - $110,000 / yr</div>
        </div>
      </div>
    `
  }
};

let sandboxState = {
  mode: 'product',
  product: { title: "African SaaS Playbook E-Book", price: 29 },
  link: { handle: "amara", title: "Amara Okafor ⚡" },
  pass: { eventName: "Tech Founders Summit 2026", attendee: "Chidi Mensah" }
};

const SIMULATED_SALES = [
  { name: "Kofi A.", city: "Accra", item: "UI Masterclass Video Course", amount: "$45" },
  { name: "Fatima B.", city: "Kano", item: "Design System Figma Kit", amount: "NGN 15,000" },
  { name: "Tunde O.", city: "London", item: "Remote UX Consultation", amount: "£120" },
  { name: "Nneka E.", city: "Abuja", item: "Tech Founders Summit Pass", amount: "NGN 50,000" }
];

document.addEventListener('DOMContentLoaded', () => {
  initFeatureTabs();
  initSandbox();
  startLiveSalesSimulator();
});

function initFeatureTabs() {
  const tabs = document.querySelectorAll('.ft-tab');
  const displayCard = document.getElementById('feature-display-card');

  function renderFeature(key) {
    const data = FEATURE_DATA[key];
    if (!data || !displayCard) return;

    displayCard.className = `${data.cardBgClass} rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden transition-all duration-300`;
    
    const stackLayer = displayCard.previousElementSibling;
    if (stackLayer) {
      stackLayer.className = `absolute -top-3.5 left-4 right-4 h-full ${data.topStackBgClass} rounded-3xl -z-10 transform -rotate-1 shadow-sm transition-all duration-300`;
    }

    displayCard.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-6 space-y-6">
          <div class="w-14 h-14 rounded-2xl bg-white text-slate-950 flex items-center justify-center text-2xl shadow-lg">
            ${data.icon}
          </div>
          <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight">
            ${data.title}
          </h2>
          <p class="text-base sm:text-lg leading-relaxed font-medium opacity-90">
            ${data.subtitle}
          </p>
          <div class="pt-2">
            <button class="${data.btnClass} font-extrabold text-xs px-7 py-3.5 rounded-full transition-all shadow-xl hover:scale-105 active:scale-95">
              ${data.buttonText}
            </button>
          </div>
        </div>

        <div class="lg:col-span-6">
          ${data.mockup}
        </div>
      </div>
    `;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active', 'bg-white', 'text-slate-950', 'shadow-md', 'font-extrabold');
        t.classList.add('text-slate-600', 'font-bold');
      });
      tab.classList.add('active', 'bg-white', 'text-slate-950', 'shadow-md', 'font-extrabold');
      tab.classList.remove('text-slate-600', 'font-bold');

      const featureKey = tab.dataset.feature;
      renderFeature(featureKey);
    });
  });

  renderFeature('invoicing');
}

function initSandbox() {
  const formContainer = document.getElementById('sandbox-form-container');
  const previewContainer = document.getElementById('sandbox-preview-container');
  const sbTabs = document.querySelectorAll('.sb-btn');
  const simulateBtn = document.getElementById('simulate-checkout-btn');

  function renderSandbox() {
    if (sandboxState.mode === 'product') {
      formContainer.innerHTML = `
        <div class="space-y-4">
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Product Title</label>
            <input type="text" id="sb-p-title" value="${sandboxState.product.title}" class="w-full px-4 py-3 rounded-xl bg-[#070F1E] border border-slate-700 text-white text-sm focus:outline-none focus:border-lightblue font-medium" />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Price ($)</label>
              <input type="number" id="sb-p-price" value="${sandboxState.product.price}" class="w-full px-4 py-3 rounded-xl bg-[#070F1E] border border-slate-700 text-lightblue font-mono font-bold text-sm focus:outline-none focus:border-lightblue" />
            </div>
            <div>
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Asset Type</label>
              <select id="sb-p-cat" class="w-full px-4 py-3 rounded-xl bg-[#070F1E] border border-slate-700 text-white text-sm focus:outline-none focus:border-lightblue">
                <option>Digital File & E-Book</option>
                <option>Video Course Masterclass</option>
                <option>Figma & Design Template</option>
              </select>
            </div>
          </div>
        </div>
      `;

      previewContainer.innerHTML = `
        <div class="w-full max-w-sm bg-white text-slate-950 rounded-3xl p-6 shadow-2xl border border-slate-200 transform hover:scale-[1.02] transition-transform">
          <div class="relative h-44 rounded-2xl overflow-hidden mb-4 bg-slate-950">
            <img src="/assets/course_mockup.jpg" class="w-full h-full object-cover" />
            <div class="absolute top-3 left-3 bg-lightblue text-slate-950 text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow">
              INSTANT FILE DOWNLOAD
            </div>
          </div>
          <div class="flex justify-between items-start mb-2">
            <h5 id="pv-p-title" class="font-bold text-slate-950 text-base leading-snug">${sandboxState.product.title}</h5>
            <span id="pv-p-price" class="font-mono font-extrabold text-lg text-slate-950 ml-2">$${sandboxState.product.price}</span>
          </div>
          <p class="text-xs text-slate-500 mb-5">Includes high-resolution assets, course chapters, and lifetime email updates.</p>
          <button class="w-full bg-slate-950 hover:bg-slate-800 text-lightblue font-extrabold text-xs py-3.5 rounded-xl shadow-md transition-all">
            Buy Now & Download
          </button>
        </div>
      `;

      document.getElementById('sb-p-title')?.addEventListener('input', (e) => {
        sandboxState.product.title = e.target.value || "Untitled Product";
        const el = document.getElementById('pv-p-title');
        if (el) el.innerText = sandboxState.product.title;
      });

      document.getElementById('sb-p-price')?.addEventListener('input', (e) => {
        sandboxState.product.price = e.target.value || 0;
        const el = document.getElementById('pv-p-price');
        if (el) el.innerText = `$${sandboxState.product.price}`;
      });

    } else if (sandboxState.mode === 'link') {
      formContainer.innerHTML = `
        <div class="space-y-4">
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Creator Handle</label>
            <input type="text" id="sb-l-handle" value="${sandboxState.link.handle}" class="w-full px-4 py-3 rounded-xl bg-[#070F1E] border border-slate-700 text-lightblue font-bold text-sm focus:outline-none focus:border-lightblue" />
          </div>
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Display Name</label>
            <input type="text" id="sb-l-name" value="${sandboxState.link.title}" class="w-full px-4 py-3 rounded-xl bg-[#070F1E] border border-slate-700 text-white text-sm focus:outline-none focus:border-lightblue" />
          </div>
        </div>
      `;

      previewContainer.innerHTML = `
        <div class="w-64 bg-slate-950 text-white rounded-[36px] p-6 shadow-2xl border-4 border-slate-800 text-center flex flex-col items-center">
          <div class="w-10 h-1 bg-slate-800 rounded-full mb-4"></div>
          <img src="/assets/creator_amara.jpg" class="w-16 h-16 rounded-full border-2 border-lightblue object-cover mb-2 shadow-lg" />
          <h5 id="pv-l-name" class="font-bold text-sm text-white">${sandboxState.link.title}</h5>
          <p id="pv-l-handle" class="text-[11px] text-lightblue font-mono font-semibold mb-4">@${sandboxState.link.handle}</p>
          <div class="w-full space-y-2.5 text-xs font-bold">
            <div class="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl border border-slate-800 transition-all cursor-pointer shadow">🛍️ My Digital Store</div>
            <div class="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl border border-slate-800 transition-all cursor-pointer shadow">🎨 Portfolio & Works</div>
            <div class="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl border border-slate-800 transition-all cursor-pointer shadow">🎟️ Summit VIP Ticket</div>
          </div>
        </div>
      `;

      document.getElementById('sb-l-name')?.addEventListener('input', (e) => {
        sandboxState.link.title = e.target.value || "Creator Name";
        const el = document.getElementById('pv-l-name');
        if (el) el.innerText = sandboxState.link.title;
      });

      document.getElementById('sb-l-handle')?.addEventListener('input', (e) => {
        sandboxState.link.handle = e.target.value || "handle";
        const el = document.getElementById('pv-l-handle');
        if (el) el.innerText = `@${sandboxState.link.handle}`;
      });

    } else if (sandboxState.mode === 'pass') {
      formContainer.innerHTML = `
        <div class="space-y-4">
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Event Title</label>
            <input type="text" id="sb-pass-event" value="${sandboxState.pass.eventName}" class="w-full px-4 py-3 rounded-xl bg-[#070F1E] border border-slate-700 text-white text-sm focus:outline-none focus:border-lightblue" />
          </div>
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Attendee Name</label>
            <input type="text" id="sb-pass-name" value="${sandboxState.pass.attendee}" class="w-full px-4 py-3 rounded-xl bg-[#070F1E] border border-slate-700 text-white text-sm focus:outline-none focus:border-lightblue" />
          </div>
        </div>
      `;

      previewContainer.innerHTML = `
        <div class="w-full max-w-sm bg-white text-slate-950 rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
          <div class="flex justify-between items-start pb-3 border-b border-slate-100">
            <div>
              <span class="bg-lightblue text-slate-950 text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow">STABLE TICKET #PASS-892</span>
              <h5 id="pv-pass-event" class="font-bold text-slate-950 text-base mt-2">${sandboxState.pass.eventName}</h5>
            </div>
            <span class="bg-slate-950 text-lightblue text-xs font-bold px-3 py-1 rounded-full font-mono">VIP</span>
          </div>

          <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
            <div>
              <div class="text-[10px] uppercase text-slate-400 font-bold">Attendee</div>
              <div id="pv-pass-name" class="font-bold text-sm text-slate-900">${sandboxState.pass.attendee}</div>
              <div class="text-xs text-sky-600 font-bold mt-1">✓ Gate QR Valid</div>
            </div>
            <div class="w-14 h-14 bg-slate-950 rounded-xl text-lightblue flex items-center justify-center text-2xl font-bold">📱</div>
          </div>
        </div>
      `;

      document.getElementById('sb-pass-event')?.addEventListener('input', (e) => {
        sandboxState.pass.eventName = e.target.value || "Event Title";
        const el = document.getElementById('pv-pass-event');
        if (el) el.innerText = sandboxState.pass.eventName;
      });

      document.getElementById('sb-pass-name')?.addEventListener('input', (e) => {
        sandboxState.pass.attendee = e.target.value || "Attendee Name";
        const el = document.getElementById('pv-pass-name');
        if (el) el.innerText = sandboxState.pass.attendee;
      });
    }
  }

  sbTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      sbTabs.forEach(t => {
        t.classList.remove('active', 'bg-lightblue', 'text-slate-950', 'font-extrabold');
        t.classList.add('text-slate-400', 'font-bold');
      });
      tab.classList.add('active', 'bg-lightblue', 'text-slate-950', 'font-extrabold');
      tab.classList.remove('text-slate-400', 'font-bold');

      if (tab.id === 'sb-tab-product') sandboxState.mode = 'product';
      if (tab.id === 'sb-tab-link') sandboxState.mode = 'link';
      if (tab.id === 'sb-tab-pass') sandboxState.mode = 'pass';

      renderSandbox();
    });
  });

  simulateBtn?.addEventListener('click', () => {
    confetti({
      particleCount: 140,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#38BDF8', '#FFFFFF', '#070F1E']
    });

    showToast("🎉 Test Order Confirmed!", "Digital product assets delivered instantly.");
  });

  renderSandbox();
}

function startLiveSalesSimulator() {
  let index = 0;
  setInterval(() => {
    const sale = SIMULATED_SALES[index];
    showToast(
      `🎉 Live Payment Received`,
      `${sale.name} in ${sale.city} bought ${sale.item} (${sale.amount})`
    );
    index = (index + 1) % SIMULATED_SALES.length;
  }, 10000);
}

function showToast(title, message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `pointer-events-auto bg-[#0E192D] text-white border border-lightblue/40 p-3.5 px-4 rounded-2xl shadow-2xl backdrop-blur-md flex items-center gap-3 transform translate-y-4 opacity-0 transition-all duration-300 max-w-sm`;

  toast.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-lightblue text-slate-950 font-black text-xs flex items-center justify-center flex-shrink-0">
      ⚡
    </div>
    <div>
      <div class="font-bold text-xs text-lightblue">${title}</div>
      <div class="text-[11px] text-slate-300 leading-snug">${message}</div>
    </div>
  `;

  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
