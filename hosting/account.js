/* Only the authenticated server inserts this script and the current account's bootstrap. */
(() => {
  "use strict";
  const initial = JSON.parse(document.getElementById("account-data").textContent);
  const state = initial.state;
  let revision = initial.revision;
  let saved = 0;
  let changed = 0;
  let inFlight = false;
  let blocked = false;
  let retry;
  const status = document.getElementById("account-save-status");

  const gate = document.createElement("dialog");
  gate.id = "account-check";
  const message = document.createElement("p");
  const check = document.createElement("button");
  check.type = "button";
  check.className = "btn primary small";
  check.textContent = "Volver a comprobar";
  const open = document.createElement("a");
  open.href = "/";
  open.target = "_blank";
  open.rel = "noopener";
  open.textContent = "Abrir la práctica en otra pestaña";
  gate.append(message, check, open);
  document.body.append(gate);
  gate.addEventListener("cancel", e => e.preventDefault());
  check.addEventListener("click", () => verifyOwner());
  // El simulacro tiene atajos globales registrados en document.
  gate.addEventListener("keydown", e => e.stopPropagation());
  let checkVersion = 0;

  function lock() {
    document.documentElement.classList.add("egel-account-locked");
    if (!gate.open) gate.showModal();
    message.textContent = "Comprobando la cuenta de SARA…";
  }

  async function verifyOwner(resume = true) {
    if (leaving || document.hidden) return false;
    const version = ++checkVersion;
    lock();
    try {
      const response = await fetch("/api/cuenta", {cache: "no-store", redirect: "error"});
      const info = response.ok ? await response.json() : null;
      if (leaving || document.hidden || version !== checkVersion) return false;
      if (response.status !== 401 && (!info || typeof info.account !== "string")) throw Error();
      if (response.status === 401 || info.account !== initial.account) {
        if (saved === changed) {
          leaving = true;
          location.replace("/");
        } else {
          message.textContent = "Para recuperar los cambios pendientes, vuelve a entrar con la cuenta que abrió esta pestaña. Mantenla abierta.";
        }
        return false;
      }
      gate.close();
      document.documentElement.classList.remove("egel-account-locked");
      if (resume) queueMicrotask(flush);
      return true;
    } catch {
      if (version === checkVersion) message.textContent = "No se pudo comprobar la cuenta. Mantén abierta esta pestaña y vuelve a intentarlo.";
      return false;
    }
  }

  async function flush() {
    clearTimeout(retry);
    if (inFlight || blocked || gate.open || saved === changed) return;
    inFlight = true;
    const attempt = changed;
    try {
      const response = await fetch("/api/progreso", {
        method: "PUT",
        headers: {"Content-Type": "application/json", "X-Egel-Account": initial.account},
        body: JSON.stringify({revision, state}),
      });
      if (response.status === 401 || response.status === 403) {
        status.textContent = "Guardado pendiente. Comprueba tu cuenta de SARA.";
        void verifyOwner(false);
        return;
      }
      if (response.status === 409 || response.status === 413) {
        blocked = true;
        status.textContent = response.status === 409
          ? "El avance cambió en otra pestaña. Exporta tu respaldo antes de recargar."
          : "Guardado detenido. Exporta tu respaldo y vuelve a entrar con SARA.";
        return;
      }
      if (!response.ok) throw Error("save");
      revision = (await response.json()).revision;
      saved = attempt;
      status.textContent = saved === changed ? "Avance guardado en tu cuenta" : "Guardando avance…";
    } catch {
      status.textContent = "Guardado pendiente. Se reintentará al recuperar conexión.";
      retry = setTimeout(flush, 3000);
      return;
    } finally {
      inFlight = false;
    }
    if (saved !== changed) queueMicrotask(flush);
  }

  function change(key, value) {
    if (state[key] === value) return;
    state[key] = value;
    changed++;
    if (!blocked) status.textContent = "Guardando avance…";
    queueMicrotask(flush);
  }
  const keys = {egel_practica_v1: "store", egel_sesion_activa_v1: "active"};
  window.egelCuenta = {
    id: initial.account,
    verifyOwner,
    getItem(k) { return state[keys[k]] || null; },
    setItem(k, val) { if (Object.hasOwn(keys, k)) change(keys[k], val); },
    removeItem(k) { if (Object.hasOwn(keys, k)) change(keys[k], null); },
  };
  const logout = document.getElementById("account-logout");
  let leaving = false;
  logout.addEventListener("click", async () => {
    if (logout.disabled) return;
    logout.disabled = true;
    try {
      if (saved !== changed) {
        await flush();
        if (saved !== changed && !window.confirm("Aún hay cambios sin guardar. ¿Salir sin conservarlos?")) return;
      }
      const response = await fetch("/auth/logout", {
        method: "POST", headers: {"X-Egel-Account": initial.account}, redirect: "error",
      });
      if (response.status === 204 || response.status === 401) {
        leaving = true;
        location.replace("/");
      } else {
        status.textContent = response.status === 403
          ? "La cuenta del navegador cambió. Recarga para ver la cuenta actual."
          : "No se pudo cerrar la sesión. Vuelve a intentarlo.";
      }
    } catch {
      status.textContent = "No se pudo cerrar la sesión. Vuelve a intentarlo.";
    } finally {
      if (!leaving) logout.disabled = false;
    }
  });
  window.addEventListener("beforeunload", e => {
    if (!leaving && saved !== changed) { e.preventDefault(); e.returnValue = ""; }
  });
  document.addEventListener("visibilitychange", () => {
    if (leaving) return;
    if (document.hidden) { ++checkVersion; lock(); }
    else void verifyOwner();
  });
  window.addEventListener("online", () => verifyOwner());
  window.addEventListener("pageshow", e => { if (e.persisted) void verifyOwner(); });
  if (document.hidden) lock();
})();
