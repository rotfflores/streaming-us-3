/* ===== BLOQUEO POR PAGO PENDIENTE (2026-12-10 12:05 PM, hasta que realice el pago). Para desbloquear: PAGO_PENDIENTE = false y subir ?v= en los HTML ===== */
window.PAGO_PENDIENTE = true;
if (window.PAGO_PENDIENTE) {
  (function () {
    var pintar = function () {
      document.title = "Contenido bloqueado";
      document.body.innerHTML = '<div style="position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;padding:2rem;text-align:center;background:#141414;color:#fff;font:18px/1.5 system-ui,sans-serif"><div style="font-size:3rem">🔒</div><h1 style="margin:0;font-size:1.6rem">Contenido bloqueado</h1><p style="margin:0;color:#bbb;max-width:28rem">Este contenido no está disponible por el momento.</p></div>';
    };
    if (document.body) pintar(); else document.addEventListener("DOMContentLoaded", pintar);
    Object.defineProperty(window, "TDN", { configurable: false, get: function () { pintar(); throw new Error("Contenido bloqueado"); }, set: function () {} });
  })();
  throw new Error("Contenido bloqueado");
}
/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Jieson
window.TDN={pareja:{},fotos:{},media:{},acceso:{},notificacion:{},sitio:{},temporadas:[],extras:[],final:{},creditos:[],postCreditos:{}};
