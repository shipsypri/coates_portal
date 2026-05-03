// Topbar shared across screens
function Topbar({ title, onNav, screen, dateRange }) {
  return (
    <div className="topbar">
      <div className="menu-btn" style={{cursor: onNav ? 'pointer' : 'default'}} onClick={onNav}>{Icon.menu()}</div>
      <div className="crumbs">
        <span className="pri">{title}</span>
        {screen && <><span className="sep">|</span><span className="sec">{screen}</span></>}
        <span className="sep">|</span>
        <a href="../invoice-recon/index.html"
           style={{color: '#9AA3B7', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 8px', borderRadius: 5, fontWeight: 400, fontSize: 13, transition: 'background 120ms, color 120ms'}}
           onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#E5E9F2'; }}
           onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9AA3B7'; }}
           title="Open Carrier Payables portal">
          Carrier Payables
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>
      <div className="right">
        {dateRange && (
          <div className="date-pill">
            <span className="label">{dateRange.label}</span>
            <span>{dateRange.value}</span>
            {Icon.chevDown(12)}
          </div>
        )}
        <div className="icon-btn" title="Beta">{Icon.beta()}</div>
        <div className="icon-btn" title="Help">{Icon.help()}</div>
        <div className="icon-btn" title="Notifications">{Icon.bell()}</div>
        <div className="avatar">JS</div>
      </div>
    </div>
  );
}
window.Topbar = Topbar;

// Donut chart - SVG
function Donut({ data, total }) {
  const r = 70, cx = 90, cy = 90, c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <svg width="180" height="180" viewBox="0 0 180 180">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#F1F2F6" strokeWidth="22"/>
      {data.map((d, i) => {
        const len = (d.value / total) * c;
        const dash = `${len} ${c - len}`;
        const off = c * 0.25 - acc;
        acc += len;
        return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={d.color} strokeWidth="22" strokeDasharray={dash} strokeDashoffset={off} />;
      })}
      <text x={cx} y={cy + 12} textAnchor="middle" fontSize="34" fontWeight="600" fill="#1F2533">{total}</text>
    </svg>
  );
}
window.Donut = Donut;
