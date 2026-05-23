const body = document.body;
const openButton = document.querySelector("[data-sidebar-open]");
const closeButtons = document.querySelectorAll("[data-sidebar-close]");

// Sidebar responsiveness drawer controls
function setSidebarOpen(isOpen) {
  body.classList.toggle("sidebar-open", isOpen);
  openButton?.setAttribute("aria-expanded", String(isOpen));
}

openButton?.addEventListener("click", () => setSidebarOpen(true));

closeButtons.forEach((button) => {
  button.addEventListener("click", () => setSidebarOpen(false));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setSidebarOpen(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    setSidebarOpen(false);
  }
});

// Accordions logic for campaign steps
document.querySelectorAll("[data-accordion] .accordion-header").forEach((header) => {
  header.addEventListener("click", () => {
    const panel = header.closest("[data-accordion]");
    const isCollapsed = panel.classList.toggle("is-collapsed");
    header.setAttribute("aria-expanded", String(!isCollapsed));
  });
});

/* ==========================================================================
   CAMPAIGN DASHBOARD CODE LOGIC
   ========================================================================== */

// --- 1. Theme Switching (Light / Dark Mode) ---
const lightBtn = document.querySelector(".lightmode-btn");
const darkBtn = document.querySelector(".darkmode-btn");

function applyTheme(theme) {
  if (theme === "dark") {
    body.classList.add("dark-theme");
    lightBtn?.classList.remove("active");
    darkBtn?.classList.add("active");
  } else {
    body.classList.remove("dark-theme");
    lightBtn?.classList.add("active");
    darkBtn?.classList.remove("active");
  }
}

// Initial theme checks
const savedTheme = localStorage.getItem("dashboard-theme") || "light";
applyTheme(savedTheme);

lightBtn?.addEventListener("click", () => {
  localStorage.setItem("dashboard-theme", "light");
  applyTheme("light");
});

darkBtn?.addEventListener("click", () => {
  localStorage.setItem("dashboard-theme", "dark");
  applyTheme("dark");
});


// --- 2. Live Search & Dropdown Filters ---
const searchInput = document.getElementById("campaign-search");
const channelFilter = document.getElementById("filter-channel");
const statusFilter = document.getElementById("filter-status");
const clearAllBtn = document.getElementById("clear-all-btn");
const campaignRows = document.querySelectorAll(".campaign-row");

function filterCampaigns() {
  const searchQuery = searchInput?.value.toLowerCase().trim() || "";
  const selectedChannel = channelFilter?.value || "";
  const selectedStatus = statusFilter?.value || "";

  campaignRows.forEach((row) => {
    const name = row.getAttribute("data-name").toLowerCase();
    const channels = row.getAttribute("data-channel").split(","); // "LinkedIn,Email"
    const status = row.getAttribute("data-status");

    // Match Search Query
    const matchesSearch = name.includes(searchQuery);

    // Match Channel Selector
    const matchesChannel = selectedChannel === "" || selectedChannel === "All" || channels.includes(selectedChannel);

    // Match Status Selector
    const matchesStatus = selectedStatus === "" || selectedStatus === "All" || status === selectedStatus;

    if (matchesSearch && matchesChannel && matchesStatus) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
}

searchInput?.addEventListener("input", filterCampaigns);
channelFilter?.addEventListener("change", filterCampaigns);
statusFilter?.addEventListener("change", filterCampaigns);

clearAllBtn?.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  if (channelFilter) channelFilter.selectedIndex = 0;
  if (statusFilter) statusFilter.selectedIndex = 0;
  filterCampaigns();
});


// --- 3. Checkboxes Toggle Interactivity ---
const selectAllCheckbox = document.getElementById("select-all-checkbox");
const rowCheckboxes = document.querySelectorAll(".row-checkbox");

selectAllCheckbox?.addEventListener("change", (e) => {
  const isChecked = e.target.checked;
  rowCheckboxes.forEach((checkbox) => {
    // Only check rows that are currently visible
    const row = checkbox.closest(".campaign-row");
    if (row && row.style.display !== "none") {
      checkbox.checked = isChecked;
      row.classList.toggle("row-selected", isChecked);
    }
  });
});

rowCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", (e) => {
    const row = checkbox.closest(".campaign-row");
    row?.classList.toggle("row-selected", e.target.checked);
    
    // Update Master Checkbox state
    const allChecked = Array.from(rowCheckboxes).every((cb) => {
      const row = cb.closest(".campaign-row");
      return row && row.style.display === "none" || cb.checked;
    });
    if (selectAllCheckbox) {
      selectAllCheckbox.checked = allChecked;
    }
  });
});


// --- 4. Interactive Action Dropdown Menus ---
const dropdowns = document.querySelectorAll(".actions-dropdown");

dropdowns.forEach((dropdown) => {
  const trigger = dropdown.querySelector(".actions-trigger");
  
  trigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    
    // Close other dropdowns
    dropdowns.forEach((other) => {
      if (other !== dropdown) {
        other.classList.remove("open");
      }
    });
    
    // Toggle active dropdown
    dropdown.classList.toggle("open");
  });
});

// Close open dropdowns when clicking outside
document.addEventListener("click", () => {
  dropdowns.forEach((dropdown) => {
    dropdown.classList.remove("open");
  });
});


// --- 5. CRM Sync Interactive Simulation ---
const syncBtns = document.querySelectorAll(".sync-crm-btn");

syncBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    
    // Trigger loading spinner
    btn.classList.add("loading");
    btn.textContent = "";
    
    // Wait for simulated sync animation
    setTimeout(() => {
      const cell = btn.parentElement;
      if (!cell) return;
      
      // Fade out loading button and replace with beautiful success indicator
      cell.innerHTML = `
        <div class="crm-info crm-synced" style="animation: dropdownFadeIn 0.3s ease-out;">
          <div class="crm-status-row">
            <svg class="crm-icon animate-spin-hover" viewBox="0 0 24 24" style="color: var(--color-crm-synced);">
              <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>
            </svg>
            <span class="crm-text" style="font-weight: 500;">Synced</span>
          </div>
          <div class="crm-time" style="font-size: 11px; color: var(--color-muted); margin-top: 2px;">Just now</div>
        </div>
      `;
    }, 1200);
  });
});

