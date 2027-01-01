(function(){
  function updateTxCounts(){
    if(typeof adminCode === 'undefined' || !adminCode) return;
    fetch('/api/admin/data?t=' + Date.now(), { headers: { 'Authorization': adminCode } })
      .then(function(r){ return r.json(); })
      .then(function(data){
        var pDep = (data.pendingDeposits || []).length;
        var pWit = (data.pendingWithdraws || []).length;

        // 1. Update Sidebar buttons with live count badges
        document.querySelectorAll('.tab-btn').forEach(function(btn){
          var txt = (btn.innerText || '').toLowerCase();
          if(txt.indexOf('deposit') !== -1 && txt.indexOf('bonus') === -1){
            var b = btn.querySelector('#depLiveBadge');
            if(!b){
              b = document.createElement('span');
              b.id = 'depLiveBadge';
              b.style.cssText = 'background:#fbbf24;color:#000;font-weight:bold;font-size:11px;padding:2px 7px;border-radius:12px;margin-left:auto;';
              btn.style.display = 'flex';
              btn.style.alignItems = 'center';
              btn.appendChild(b);
            }
            b.innerText = pDep;
            b.style.display = pDep > 0 ? 'inline-block' : 'none';
          }
          if(txt.indexOf('withdraw') !== -1){
            var wb = btn.querySelector('#withdrawalsBadge') || btn.querySelector('#witLiveBadge');
            if(!wb){
              wb = document.createElement('span');
              wb.id = 'witLiveBadge';
              btn.style.display = 'flex';
              btn.style.alignItems = 'center';
              btn.appendChild(wb);
            }
            wb.style.cssText = 'background:#ef4444;color:#fff;font-weight:bold;font-size:11px;padding:2px 7px;border-radius:12px;margin-left:auto;';
            wb.innerText = pWit;
            wb.style.display = pWit > 0 ? 'inline-block' : 'none';
          }
        });

        // 2. Show prominent summary banner at the top of main Dashboard
        var dash = document.getElementById('dashboardTab');
        if(dash){
          var bar = document.getElementById('dashPendingSummaryBar');
          if(!bar){
            bar = document.createElement('div');
            bar.id = 'dashPendingSummaryBar';
            bar.style.cssText = 'display:flex;gap:12px;flex-wrap:wrap;margin-bottom:14px;';
            dash.insertBefore(bar, dash.firstChild);
          }
          bar.innerHTML =
            '<div onclick="if(typeof openCleanDeposit===\'function\')openCleanDeposit()" style="flex:1;min-width:160px;background:#131c31;border:1px solid #fbbf24;border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">' +
              '<span style="color:#fbbf24;font-weight:bold;font-size:13px;">💰 Pending Deposits</span>' +
              '<span style="background:#fbbf24;color:#000;font-weight:bold;font-size:15px;padding:2px 12px;border-radius:14px;">' + pDep + '</span>' +
            '</div>' +
            '<div onclick="if(typeof openCleanWithdraw===\'function\')openCleanWithdraw()" style="flex:1;min-width:160px;background:#131c31;border:1px solid #ef4444;border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">' +
              '<span style="color:#f87171;font-weight:bold;font-size:13px;">💸 Pending Withdrawals</span>' +
              '<span style="background:#ef4444;color:#fff;font-weight:bold;font-size:15px;padding:2px 12px;border-radius:14px;">' + pWit + '</span>' +
            '</div>';
        }
      }).catch(function(){});
  }

  document.addEventListener('DOMContentLoaded', function(){ setTimeout(updateTxCounts, 400); });
  if(typeof socket !== 'undefined'){
    socket.on('newTransaction', function(){ setTimeout(updateTxCounts, 300); });
  }
  document.addEventListener('click', function(e){
    if(e.target && (e.target.innerText === 'Approve' || e.target.innerText === 'Reject')){
      setTimeout(updateTxCounts, 600);
    }
  });
})();