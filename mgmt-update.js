/* mgmt-update: supervisory levels restored to their state before the 2026-12-04 update.
   The 2026-12-04 (PAR 30+) level overrides are no longer applied, so the app's own
   BRANCH_FULL_MANAGEMENT_BY_NAME / BRANCH_DIRECTORY values are used as they were before.
   بولس فاضل جبرائيل حبشي (left the company) is removed from every level table and
   from the Digital (D) branches. */
(function () {
  var B = "بولس فاضل جبرائيل حبشي";
  var F = ["supervisor", "manager", "sector"];
  function clearIn(obj) {
    if (!obj) return;
    for (var i = 0; i < F.length; i++) {
      var f = F[i];
      if (typeof obj[f] === "string" && obj[f].indexOf(B) !== -1) obj[f] = "";
    }
  }
  try { Object.keys(BRANCH_FULL_MANAGEMENT_BY_NAME).forEach(function (k) { clearIn(BRANCH_FULL_MANAGEMENT_BY_NAME[k]); }); } catch (e) {}
  try { Object.keys(BRANCH_MANAGEMENT_BY_NAME).forEach(function (k) { clearIn(BRANCH_MANAGEMENT_BY_NAME[k]); }); } catch (e) {}
  try { Object.keys(BRANCH_MANAGEMENT_BY_CODE).forEach(function (k) { clearIn(BRANCH_MANAGEMENT_BY_CODE[k]); }); } catch (e) {}
  try { BRANCH_DIRECTORY.forEach(function (d) { if (d && typeof d.operationManager === "string" && d.operationManager.indexOf(B) !== -1) d.operationManager = ""; }); } catch (e) {}
  try { if (typeof BRANCH_MANAGER_MAP !== "undefined" && BRANCH_MANAGER_MAP) { Object.keys(BRANCH_MANAGER_MAP).forEach(function (k) { if (String(BRANCH_MANAGER_MAP[k] || "").indexOf(B) !== -1) BRANCH_MANAGER_MAP[k] = ""; }); } } catch (e) {}
})();
