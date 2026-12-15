/* mgmt-update: the 2026-12-04 PAR 30+ level overrides are no longer applied, so the app
   uses the supervisory levels it had before that update. The ten branches added on
   2026-12-04 stay in the branch list with the data they were added with, and no
   supervisor/sector is invented for them. بولس فاضل جبرائيل حبشي (left) is cleared
   from the Digital (D) branches only. */
(function () {
  var B = "بولس فاضل جبرائيل حبشي";
  var F = ["supervisor", "manager", "sector"];
  var DIG = /(^|\s)D\s*-/;
  var CODES = ["1000", "1001", "1002", "1003", "1004", "1005", "1006", "1007", "1008", "1009", "1010", "1011", "1012", "1013", "1014", "1015", "1016", "1160", "1161", "1162", "1163", "1164", "1165", "1166", "1167", "1168", "1169", "1170", "1171", "1172", "1173", "1174", "1175", "1176", "1177", "1178", "1179", "1180", "1181", "1182", "1183", "1184", "1185", "1186", "1187", "1188", "1189", "1190", "1191", "1192", "1193", "1194", "1195", "1196", "1197", "1198", "1199", "1208", "1209", "1210", "1211", "1213", "1214", "1215", "1216", "1219", "1220", "1221", "1222", "1223", "1224", "1225", "1226", "1227", "1228", "1229", "1230", "1231", "1232", "1233", "1234", "1235", "1236", "1237", "1238", "1239", "1240", "1241", "1242", "1243", "1244", "1245", "1246", "1247", "1248", "1249", "1250", "1251", "1252", "1253", "1254", "1255", "1256", "1257", "1269", "1270", "1271", "1272", "1273", "1283", "1289", "1290", "1291", "1299", "733", "855", "856", "870", "919", "981", "988", "997", "998"];
  function clearObj(o) { if (!o) return; for (var i = 0; i < F.length; i++) { var f = F[i]; if (typeof o[f] === "string" && o[f].indexOf(B) !== -1) o[f] = ""; } }
  try { Object.keys(BRANCH_FULL_MANAGEMENT_BY_NAME).forEach(function (k) { if (DIG.test(k)) clearObj(BRANCH_FULL_MANAGEMENT_BY_NAME[k]); }); } catch (e) {}
  try { Object.keys(BRANCH_MANAGEMENT_BY_NAME).forEach(function (k) { if (DIG.test(k)) clearObj(BRANCH_MANAGEMENT_BY_NAME[k]); }); } catch (e) {}
  try { Object.keys(BRANCH_MANAGEMENT_BY_CODE).forEach(function (k) { if (CODES.indexOf(k) !== -1) clearObj(BRANCH_MANAGEMENT_BY_CODE[k]); }); } catch (e) {}
  try { BRANCH_DIRECTORY.forEach(function (d) { if (d && DIG.test(String(d.branch || "")) && typeof d.operationManager === "string" && d.operationManager.indexOf(B) !== -1) d.operationManager = ""; }); } catch (e) {}
  try { var DN = [{"branch": "المركز الرئيسي - D - MR SHR 2", "operationManager": "امير عبدالشافي عيد محمد - مدير رقمي اقليمي"}, {"branch": "الجيزة - الوردان", "operationManager": "ناصر انور عبد الظاهر على - مدير العمليات"}, {"branch": "الجيزة - اوفرسيز", "operationManager": "ناصر انور عبد الظاهر على - مدير العمليات"}, {"branch": "الجيزة - برنشت", "operationManager": "ابراهيم فؤاد ابراهيم - مدير عمليات"}, {"branch": "القاهرة - حلوان Smart", "operationManager": "ابراهيم فؤاد ابراهيم - مدير عمليات"}, {"branch": "القاهرة - شبرا مصر Smart", "operationManager": "علاء ناصر محمود الناظر - مدير العمليات"}, {"branch": "القليوبية - العبور تمويل متوسط", "operationManager": ""}, {"branch": "القليوبية - بتمده", "operationManager": "روماني شكري برنابه عطيه"}, {"branch": "القليوبية - قليوب Smart", "operationManager": ""}, {"branch": "مرسي مطروح - الحمام", "operationManager": "وليد ابوزيد على البسطويسى"}];
    var have = {}; BRANCH_DIRECTORY.forEach(function (d) { have[d.branch] = 1; });
    DN.forEach(function (d) { if (!have[d.branch]) BRANCH_DIRECTORY.push(d); }); } catch (e) {}
})();
