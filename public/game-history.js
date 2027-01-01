window.openCleanHistory = function() {
  var all = document.querySelectorAll('.tab-content');
  for (var i = 0; i < all.length; i++) {
    all[i].classList.remove('active');
    all[i].classList.add('hidden');
    all[i].style.display = 'none';
  }
  var box = document.getElementById('cleanHistoryTab');
  if (!box) {
    box = document.createElement('div');
    box.id = 'cleanHistoryTab';
    box.className = 'tab-content';
    var d = document.getElementById('dashboardTab') || document.querySelector('.tab-content');
    d.parentNode.appendChild(box);
  }
  box.classList.remove('hidden');
  box.classList.add('active');
  box.style.display = 'block';
  box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><span style="font-size:16px;font-weight:bold;color:#fff;">📜 Game History</span><div style="display:flex;gap:8px;"><button onclick="openCleanHistory()" style="background:#3b82f6;color:#fff;border:none;padding:7px 14px;border-radius:8px;font-size:12px;font-weight:bold;cursor:pointer;">🔄 Refresh</button><button onclick="deleteAllGameHistory()" style="background:#ef4444;color:#fff;border:none;padding:7px 14px;border-radius:8px;font-size:12px;font-weight:bold;cursor:pointer;">🗑️ Delete All</button></div></div><div style="overflow-x:auto;background:#0b1120;border:1px solid #1e293b;border-radius:10px;"><table style="width:100%;border-collapse:collapse;font-size:12px;"><thead><tr style="border-bottom:1px solid #1e293b;color:#64748b;font-size:10px;text-transform:uppercase;text-align:left;"><th style="padding:12px 10px;">ROUND</th><th style="padding:12px 10px;">WINNER (NAME &amp; CARTELA)</th><th style="padding:12px 10px;">POT / PRIZE (DERASH)</th><th style="padding:12px 10px;">PLAYERS (CARTELAS)</th><th style="padding:12px 10px;">TIME</th></tr></thead><tbody id="cleanHistoryBody"><tr><td colspan="5" style="text-align:center;padding:20px;color:#94a3b8;">Loading game history...</td></tr></tbody></table></div>';
  fetch('/api/admin/game-history?t=' + Date.now()).then(function(r){ return r.json(); }).then(function(list){
    var tb = document.getElementById('cleanHistoryBody');
    if (!tb) return;
    if (!list || list.length === 0) {
      tb.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:20px;color:#94a3b8;">No completed rounds recorded yet.</td></tr>';
      return;
    }
    tb.innerHTML = '';
    list.forEach(function(g, idx){
      tb.innerHTML += '<tr style="border-bottom:1px solid #1e293b;"><td style="padding:11px 10px;font-weight:bold;color:#38bdf8;">#'+(g.round || (list.length - idx))+'</td><td style="padding:11px 10px;color:#e2e8f0;font-weight:600;">'+(g.winners||'-')+'</td><td style="padding:11px 10px;color:#10b981;font-weight:bold;">'+(g.prize||0)+' ETB</td><td style="padding:11px 10px;color:#fbbf24;font-weight:bold;">'+(g.players||0)+'</td><td style="padding:11px 10px;color:#94a3b8;font-size:11px;">'+(g.time||'-')+'</td></tr>';
    });
  }).catch(function(){});
};

window.deleteAllGameHistory = function() {
  if (!confirm('Are you sure you want to permanently delete all Game History?')) return;
  fetch('/api/admin/game-history/clear', {
    method: 'DELETE',
    headers: { 'Authorization': adminCode }
  }).then(function(r){ return r.json(); }).then(function(d){
    if (d.success) {
      alert('✅ Game History permanently deleted!');
      openCleanHistory();
    }
  });
};

document.addEventListener('click', function(e) {
  var b = e.target.closest('.tab-btn');
  if (!b) return;
  if ((b.innerText || '').toLowerCase().indexOf('history') !== -1) {
    e.stopImmediatePropagation();
    e.preventDefault();
    openCleanHistory();
  } else {
    var box = document.getElementById('cleanHistoryTab');
    if (box) box.style.display = 'none';
  }
}, true);
