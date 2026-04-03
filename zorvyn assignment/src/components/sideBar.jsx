import { useApp, ACTIONS } from "../context/AppContext.jsx";

// ─── Nav items config ─────────────────────────────────────────────────────────

const NAV_ITEMS = [
  {
    page: "overview",
    label: "Overview",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.9" />
        <rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.5" />
        <rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.5" />
        <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.5" />
      </svg>
    ),
  },
  {
    page: "transactions",
    label: "Transactions",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M2 4h12M2 8h12M2 12h7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    badge: (count) => count,
  },
  {
    page: "insights",
    label: "Insights",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M2 12L5.5 7.5L8.5 9.5L12 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="5" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
];

const SETTINGS_ITEMS = [
  {
    label: "Preferences",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M8 1v2M8 13v2M1 8h2M13 8h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function Sidebar() {
  const { activePage, role, transactions, dispatch } = useApp();

  const setPage = (page) => dispatch({ type: ACTIONS.SET_PAGE, payload: page });

  const toggleRole = () =>
    dispatch({
      type: ACTIONS.SET_ROLE,
      payload: role === "admin" ? "viewer" : "admin",
    });

  return (
    <aside style={styles.sidebar}>
      {/* Brand */}
      <div style={styles.brand}>
        <div style={styles.brandIcon}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 10L5.5 6L8 8.5L11.5 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span style={styles.brandName}>Fintrack</span>
      </div>

      {/* Main nav */}
      <p style={styles.sectionLabel}>Menu</p>
      <nav style={styles.nav}>
        {NAV_ITEMS.map(({ page, label, icon, badge }) => {
          const isActive = activePage === page;
          return (
            <button
              key={page}
              onClick={() => setPage(page)}
              style={{
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {}),
              }}
            >
              {isActive && <span style={styles.activeBar} />}
              <span style={{ ...styles.navIcon, ...(isActive ? styles.navIconActive : {}) }}>
                {icon}
              </span>
              <span style={{ ...styles.navLabel, ...(isActive ? styles.navLabelActive : {}) }}>
                {label}
              </span>
              {badge && (
                <span style={styles.badge}>{badge(transactions.length)}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Settings nav */}
      <p style={{ ...styles.sectionLabel, marginTop: 20 }}>Settings</p>
      <nav style={styles.nav}>
        {SETTINGS_ITEMS.map(({ label, icon }) => (
          <button key={label} style={styles.navItem}>
            <span style={styles.navIcon}>{icon}</span>
            <span style={styles.navLabel}>{label}</span>
          </button>
        ))}
      </nav>

      <div style={{ flex: 1 }} />

      {/* Role switcher */}
      <button onClick={toggleRole} style={styles.rolePill} title="Click to switch role">
        <div style={styles.roleTop}>
          <span style={styles.roleDot} />
          <span style={styles.roleChevron}>▾</span>
        </div>
        <p style={styles.roleLabel}>Active role</p>
        <p style={styles.roleValue}>{role === "admin" ? "Admin" : "Viewer"}</p>
      </button>

      {/* User */}
      <div style={styles.userRow}>
        <div style={styles.avatar}>AJ</div>
        <div>
          <p style={styles.userName}>Alex Johnson</p>
          <p style={styles.userEmail}>alex@mail.com</p>
        </div>
      </div>
    </aside>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = {
  sidebar: {
    width: 200,
    minWidth: 200,
    height: "100vh",
    background: "#0d0f1a",
    borderRight: "0.5px solid rgba(255,255,255,0.06)",
    display: "flex",
    flexDirection: "column",
    padding: "24px 16px",
    boxSizing: "border-box",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 36,
    padding: "0 4px",
  },
  brandIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    background: "linear-gradient(135deg, #7c6ff7, #a78bfa)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  brandName: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 15,
    fontWeight: 600,
    color: "#f0f0f5",
    letterSpacing: "-0.3px",
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: 500,
    color: "rgba(255,255,255,0.22)",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    padding: "0 8px",
    marginBottom: 6,
    margin: "0 0 6px",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "9px 10px",
    borderRadius: 8,
    cursor: "pointer",
    background: "none",
    border: "none",
    width: "100%",
    textAlign: "left",
    transition: "background 0.15s",
    color: "inherit",
  },
  navItemActive: {
    background: "rgba(124,111,247,0.15)",
  },
  activeBar: {
    width: 3,
    height: 20,
    borderRadius: 2,
    background: "#7c6ff7",
    marginLeft: -14,
    marginRight: 4,
    flexShrink: 0,
    display: "block",
  },
  navIcon: {
    width: 16,
    height: 16,
    color: "rgba(255,255,255,0.3)",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  navIconActive: {
    color: "#a78bfa",
  },
  navLabel: {
    fontSize: 13,
    color: "rgba(255,255,255,0.45)",
    letterSpacing: "-0.1px",
    flex: 1,
  },
  navLabelActive: {
    color: "#a78bfa",
    fontWeight: 500,
  },
  badge: {
    fontSize: 10,
    background: "rgba(124,111,247,0.2)",
    color: "#a78bfa",
    padding: "2px 6px",
    borderRadius: 20,
    fontWeight: 500,
    marginLeft: "auto",
  },
  rolePill: {
    background: "rgba(255,255,255,0.05)",
    border: "0.5px solid rgba(255,255,255,0.08)",
    borderRadius: 10,
    padding: "10px 12px",
    marginBottom: 6,
    cursor: "pointer",
    width: "100%",
    textAlign: "left",
  },
  roleTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  roleDot: {
    display: "inline-block",
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "#a78bfa",
  },
  roleChevron: {
    fontSize: 10,
    color: "rgba(255,255,255,0.25)",
  },
  roleLabel: {
    fontSize: 10,
    color: "rgba(255,255,255,0.3)",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    margin: 0,
  },
  roleValue: {
    fontSize: 13,
    fontWeight: 500,
    color: "rgba(255,255,255,0.8)",
    fontFamily: "'Space Grotesk', sans-serif",
    margin: "2px 0 0",
  },
  userRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 4px",
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #5b4fcf, #8b7cf8)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: 600,
    color: "#fff",
    fontFamily: "'Space Grotesk', sans-serif",
    flexShrink: 0,
  },
  userName: {
    fontSize: 12,
    fontWeight: 500,
    color: "rgba(255,255,255,0.75)",
    margin: 0,
  },
  userEmail: {
    fontSize: 10,
    color: "rgba(255,255,255,0.28)",
    margin: 0,
  },
};