// auth.js — bypass (không phân quyền, ai có link đều dùng được)
var AUTH = {
  require: function(cb) { cb({ hoten:'', role:'admin' }); },
  renderUserBar: function() {},
  allowedBP: function() { return '*'; },
  canAccess: function() { return true; }
};
