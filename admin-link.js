/* Shows a "back to Admin" bar on public pages, only on devices signed in to the admin portal. */
(function(){
  try { if (!localStorage.getItem("e3d_board_key")) return; } catch (e) { return; }
  function add(){
    if (document.getElementById("e3d-adminbar")) return;
    var bar = document.createElement("div");
    bar.id = "e3d-adminbar";
    bar.setAttribute("style", "position:sticky;top:0;z-index:999;display:flex;align-items:center;justify-content:space-between;gap:10px;background:#111;color:#fff;padding:8px 12px;padding-top:calc(8px + env(safe-area-inset-top,0px));font:700 .85rem Fredoka,ui-rounded,'Arial Rounded MT Bold',system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase");
    var a = document.createElement("a");
    a.href = "/admin/"; a.textContent = "← Admin portal";
    a.setAttribute("style", "color:#111;background:#FF6A1A;border:2px solid #fff;border-radius:999px;padding:6px 12px;text-decoration:none");
    var s = document.createElement("span"); s.textContent = "Admin view"; s.setAttribute("style", "color:#bbb;font-size:.75rem");
    bar.appendChild(a); bar.appendChild(s);
    document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();
