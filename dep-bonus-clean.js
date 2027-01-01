window.tdbState = { enabled: false, percent: 50, durationHours: 24, expiresAt: 0 };

window.openCleanDepBonus = function() {
  var all = document.querySelectorAll('.tab-content');
  for (var i = 0; i < all.length; i++) {
    all[i].classList.remove('active');
    all[i].classList.add('hidden');
    all[i].style.display = 'none';
  }
  var box = document.getElementById('cleanDepBonusTab');
  if (!box) {
    box = document.createElement('div');
    box.id = 'cleanDepBonusTab';
    box.className = 'tab-content';
    var d = document.getElementById('dashboardTab') || document.querySelector('.tab-content');
    d.parentNode.appendChild(box);
  }
  box.classList.remove('hidden');
  box.classList.add('active');
  box.style.display = 'block';

  var isOn = !!window.tdbState.enabled;
  var stTitle = isOn ? '🟢 Active / Enabled (' + window.tdbState.percent + '% Bonus)' : '⛔ Inactive / Disabled';
  var stColor = isOn ? '#10b981' : '#f87171';
  var stSub = isOn ? 'Ends at: ' + new Date(window.tdbState.expiresAt).toLocaleString() : 'Click the ON/OFF button to activate';
  var toggleBg = isOn ? '#10b981' : '#ef4444';
  var toggleTxt = isOn ? '✅ ON (Click to Turn OFF)' : '⛔ OFF (Click to Turn ON)';

  box.innerHTML =
    '<div style="background:#0b1120;border:1px solid #334155;border-radius:14px;padding:18px;max-width:680px;">' +
      '<div style="font-size:17px;font-weight:bold;color:#fbbf24;margin-bottom:4px;">💰 Timed Deposit Bonus (%)</div>' +
      '<div style="font-size:12px;color:#cbd5e1;margin-bottom:14px;">Reward players with extra Play Balance for deposits approved during the active duration.</div>' +

      '<div style="background:#131c31;border:1px solid #334155;border-radius:10px;padding:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
        '<div>' +
          '<div style="font-size:10px;color:#94a3b8;font-weight:bold;letter-spacing:0.05em;">PROMOTION STATUS</div>' +
          '<div style="font-size:14px;font-weight:bold;color:' + stColor + ';margin-top:3px;">' + stTitle + '</div>' +
          '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">' + stSub + '</div>' +
        '</div>' +
        '<button onclick="toggleCleanDepBonus()" style="background:' + toggleBg + ';color:#fff;border:none;padding:10px 16px;border-radius:8px;font-size:12px;font-weight:bold;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.35);">' + toggleTxt + '</button>' +
      '</div>' +

      '<div style="background:#131c31;border:1px solid #334155;border-radius:10px;padding:14px;margin-bottom:12px;">' +
        '<div style="font-size:12px;font-weight:bold;color:#fbbf24;margin-bottom:8px;">💰 Deposit Bonus Percentage / የቦነስ መቶኛ (%)</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
          '<input type="number" id="cTdbPct" value="' + window.tdbState.percent + '" placeholder="Enter % (e.g. 50)" style="flex:1;min-width:120px;background:#1e293b;border:2px solid #fbbf24;color:#ffffff;padding:10px 12px;border-radius:8px;font-weight:bold;font-size:15px;outline:none;">' +
          '<button onclick="setCTdb(1,10)" style="background:#1e3a8a;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:8px 12px;font-weight:bold;cursor:pointer;">10%</button>' +
          '<button onclick="setCTdb(1,20)" style="background:#1e3a8a;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:8px 12px;font-weight:bold;cursor:pointer;">20%</button>' +
          '<button onclick="setCTdb(1,30)" style="background:#1e3a8a;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:8px 12px;font-weight:bold;cursor:pointer;">30%</button>' +
          '<button onclick="setCTdb(1,50)" style="background:#1e3a8a;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:8px 12px;font-weight:bold;cursor:pointer;">50%</button>' +
          '<button onclick="setCTdb(1,100)" style="background:#1e3a8a;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:8px 12px;font-weight:bold;cursor:pointer;">100%</button>' +
        '</div>' +
      '</div>' +

      '<div style="background:#131c31;border:1px solid #334155;border-radius:10px;padding:14px;margin-bottom:14px;">' +
        '<div style="font-size:12px;font-weight:bold;color:#38bdf8;margin-bottom:8px;">🕒 Active Duration / የቆይታ ጊዜ (Hours)</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
          '<input type="number" id="cTdbHrs" value="' + window.tdbState.durationHours + '" placeholder="Enter Hours (e.g. 24)" style="flex:1;min-width:120px;background:#1e293b;border:2px solid #38bdf8;color:#ffffff;padding:10px 12px;border-radius:8px;font-weight:bold;font-size:15px;outline:none;">' +
          '<button onclick="setCTdb(2,1)" style="background:#1e3a8a;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:8px 11px;font-weight:bold;cursor:pointer;">1h</button>' +
          '<button onclick="setCTdb(2,3)" style="background:#1e3a8a;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:8px 11px;font-weight:bold;cursor:pointer;">3h</button>' +
          '<button onclick="setCTdb(2,6)" style="background:#1e3a8a;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:8px 11px;font-weight:bold;cursor:pointer;">6h</button>' +
          '<button onclick="setCTdb(2,12)" style="background:#1e3a8a;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:8px 11px;font-weight:bold;cursor:pointer;">12h</button>' +
          '<button onclick="setCTdb(2,24)" style="background:#1e3a8a;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:8px 11px;font-weight:bold;cursor:pointer;">24h</button>' +
          '<button onclick="setCTdb(2,48)" style="background:#1e3a8a;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:8px 11px;font-weight:bold;cursor:pointer;">48h</button>' +
        '</div>' +
      '</div>' +

      '<div style="display:flex;gap:10px;">' +
        '<button onclick="saveCTdb(true)" style="flex:2;background:#10b981;color:#fff;border:none;padding:12px;border-radius:8px;font-weight:bold;font-size:13px;cursor:pointer;">⚡ Save &amp; Activate (ON)</button>' +
        '<button onclick="saveCTdb(false)" style="flex:1;background:#ef4444;color:#fff;border:none;padding:12px;border-radius:8px;font-weight:bold;font-size:13px;cursor:pointer;">■ Turn OFF</button>' +
      '</div>' +
    '</div>';
};

window.toggleCleanDepBonus = function() {
  saveCTdb(!window.tdbState.enabled);
};

window.setCTdb = function(t, v) {
  if (t === 1) {
    window.tdbState.percent = v;
    var el1 = document.getElementById('cTdbPct');
    if (el1) el1.value = v;
  } else {
    window.tdbState.durationHours = v;
    var el2 = document.getElementById('cTdbHrs');
    if (el2) el2.value = v;
  }
};

window.saveCTdb = function(act) {
  var pctEl = document.getElementById('cTdbPct');
  var hrsEl = document.getElementById('cTdbHrs');
  var pct = pctEl ? (parseFloat(pctEl.value) || 50) : (window.tdbState.percent || 50);
  var hrs = hrsEl ? (parseFloat(hrsEl.value) || 24) : (window.tdbState.durationHours || 24);
  fetch('/api/admin/deposit-bonus', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': adminCode },
    body: JSON.stringify({ enabled: act, percent: pct, durationHours: hrs, duration: hrs })
  }).then(function(r){ return r.json(); }).then(function(d){
    if (d && d.success) {
      window.tdbState = d.bonus || { enabled: act, percent: pct, durationHours: hrs, expiresAt: Date.now() + hrs * 3600000 };
      openCleanDepBonus();
    }
  });
};

document.addEventListener('click', function(e) {
  var b = e.target.closest('.tab-btn');
  if (!b) return;
  if ((b.innerText || '').toLowerCase().indexOf('deposit bonus') !== -1) {
    e.stopImmediatePropagation();
    e.preventDefault();
    fetch('/api/admin/deposit-bonus').then(function(r){ return r.json(); }).then(function(d){
      if (d) window.tdbState = d;
      openCleanDepBonus();
    }).catch(function(){ openCleanDepBonus(); });
  } else {
    var box = document.getElementById('cleanDepBonusTab');
    if (box) box.style.display = 'none';
  }
}, true);
