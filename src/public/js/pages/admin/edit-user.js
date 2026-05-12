const userId = document.getElementById("userId")?.value;

if (!userId) {
  console.error("User ID not found");
}

const API = `/api/users/${userId}`;

let originalUser = null;

/* =========================================================
   TOKEN
========================================================= */
function getToken() {
  return localStorage.getItem("accessToken");
}

/* =========================================================
   HEADERS
========================================================= */
function getHeaders() {

  const token = getToken();

  if (!token) {
    window.location.href = "/login";
    return {};
  }

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  };
}

/* =========================================================
   ALERT
========================================================= */
function showAlert(message, type = "success") {

  const container =
    document.getElementById("alertContainer");

  if (!container) return;

  const alertTypeMap = {
    success: "success",
    error: "danger",
    warning: "warning",
    info: "info"
  };

  container.innerHTML = `
    <div class="alert alert-${alertTypeMap[type] || "success"} alert-dismissible fade show">
      ${message}

      <button
        type="button"
        class="btn-close"
        data-bs-dismiss="alert"
      ></button>
    </div>
  `;

  setTimeout(() => {
    container.innerHTML = "";
  }, 3000);
}

/* =========================================================
   SAFE VALUE
========================================================= */
function getValue(id) {

  const el = document.getElementById(id);

  if (!el) return "";

  return el.value.trim();
}

/* =========================================================
   BUILD PAYLOAD
========================================================= */
function buildPayload() {

  const payload = {
    full_name: getValue("fullName"),
    phone_number: getValue("phoneNumber"),
    gender:
      document.getElementById("gender")?.value ||
      "hidden",
    address: getValue("address"),
    date_of_birth:
      document.getElementById("dateOfBirth")?.value ||
      null
  };

  // ================= VALIDATE PHONE =================
  const phoneRegex =
    /^(0[3|5|7|8|9])+([0-9]{8})$/;

  if (
    payload.phone_number &&
    !phoneRegex.test(payload.phone_number)
  ) {
    showAlert(
      "Số điện thoại không hợp lệ",
      "error"
    );

    return null;
  }

  // remove empty values
  Object.keys(payload).forEach(key => {

    if (
      payload[key] === "" ||
      payload[key] === undefined
    ) {
      delete payload[key];
    }

  });

  return payload;
}

/* =========================================================
   RENDER STATUS
========================================================= */
function renderStatus(isActive) {

  const statusEl =
    document.getElementById("userStatus");

  const lockBtn =
    document.getElementById("lockBtn");

  if (!statusEl || !lockBtn) return;

  const active = Number(isActive) === 1;

  statusEl.innerHTML = active
    ? `<span class="badge bg-success">Active</span>`
    : `<span class="badge bg-danger">Locked</span>`;

  lockBtn.innerHTML = active
    ? "🔒 Lock"
    : "🔓 Unlock";
}

/* =========================================================
   LOAD USER
========================================================= */
async function loadUser() {

  try {

    const res = await fetch(API, {
      method: "GET",
      headers: getHeaders()
    });

    if (res.status === 401) {
      window.location.href = "/login";
      return;
    }

    const data = await res.json();

    if (!res.ok) {
      throw new Error(
        data.message || "Cannot load user"
      );
    }

    originalUser = data;

    /* ================= SET FORM ================= */

    document.getElementById("email").value =
      data.email || "";

    document.getElementById("fullName").value =
      data.full_name || "";

    document.getElementById("phoneNumber").value =
      data.phone_number || "";

    document.getElementById("gender").value =
      data.gender || "hidden";

    document.getElementById("address").value =
      data.address || "";

    document.getElementById("dateOfBirth").value =
      data.date_of_birth
        ? data.date_of_birth.split("T")[0]
        : "";

    document.getElementById("roleId").value =
      data.role_id || 2;

    renderStatus(data.is_active);

  } catch (err) {

    console.error(err);

    showAlert(
      err.message || "Load user failed",
      "error"
    );

  }
}

/* =========================================================
   UPDATE PROFILE
========================================================= */
const editUserForm =
  document.getElementById("editUserForm");

if (editUserForm) {

  editUserForm.addEventListener(
    "submit",
    async (e) => {

      e.preventDefault();

      try {

        const payload = buildPayload();
        if (!payload) return;

        console.log(
          "UPDATE PAYLOAD:",
          payload
        );

        if (
          Object.keys(payload).length === 0
        ) {
          showAlert(
            "Không có thay đổi nào",
            "warning"
          );

          return;
        }

        const res = await fetch(API, {
          method: "PATCH",
          headers: getHeaders(),
          body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(
            data.message || "Update failed"
          );
        }

        showAlert(
        "Đã cập nhật thông tin thành công",
        "success"
      );

        await loadUser();

      } catch (err) {

        console.error(err);

        showAlert(
          err.message || "Update failed",
          "error"
        );

      }

    }
  );

}

/* =========================================================
   UPDATE ROLE
========================================================= */
const roleSelect =
  document.getElementById("roleId");
if (roleSelect) {

  roleSelect.addEventListener(
    "change",
    async (e) => {

      try {

        const role_id =
          Number(e.target.value);

        const res = await fetch(
          `${API}/role`,
          {
            method: "PATCH",
            headers: getHeaders(),
            body: JSON.stringify({
              role_id
            })
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(
            data.message ||
              "Role update failed"
          );
        }

        showAlert(
          data.message ||
            "Role updated"
        );

        await loadUser();

      } catch (err) {

        console.error(err);

        showAlert(
          err.message,
          "error"
        );

      }

    }
  );

}

/* =========================================================
   LOCK / UNLOCK USER
========================================================= */
const lockBtn =
  document.getElementById("lockBtn");

if (lockBtn) {

  lockBtn.addEventListener(
    "click",
    async () => {

      try {

        if (!originalUser) return;

        const shouldLock =
          Number(originalUser.is_active) === 1;

        const res = await fetch(
          `${API}/lock`,
          {
            method: "PATCH",
            headers: getHeaders(),
            body: JSON.stringify({
              lock: shouldLock
            })
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(
            data.message || "Lock failed"
          );
        }

        showAlert(
          data.message || "Done"
        );

        await loadUser();

      } catch (err) {

        console.error(err);

        showAlert(
          err.message,
          "error"
        );

      }

    }
  );

}

/* =========================================================
   INIT
========================================================= */
document.addEventListener(
  "DOMContentLoaded",
  () => {
    loadUser();
  }
);