/*!
 * butdo-connector.js – Kết nối phần mềm của trường với Bút Đỏ (bộ trò chơi lớp học)
 * Không cần thư viện. Dùng được trong HTML thuần, Google Apps Script (HtmlService), React/Vue…
 *
 *   ButDo.config({ url: 'https://tmthiengct.github.io/but-do/' });
 *   ButDo.embed(document.getElementById('khungButDo'), { view: 'stage' }); // nhúng vào trang
 *   // hoặc: ButDo.open('wheel');                                          // mở tab riêng (dùng được camera, toàn màn hình)
 *   ButDo.importClasses([{ name: '9.3', students: [{ name: 'Nguyễn Văn An', code: '2300000001', photo: 'https://… hoặc data:image/…' }] }]);
 *   ButDo.on('session', s => console.log(s));       // mỗi lần gọi tên / chấm Đúng–Sai
 *   const st = await ButDo.getStats('9.3');          // thống kê tích lũy + từng buổi
 */
(function (g) {
  'use strict';
  var cfg = { url: 'https://tmthiengct.github.io/but-do/' };
  var win = null, frame = null, ready = false, queue = [], handlers = {}, waits = {}, seq = 0, pingT = null;
  function origin() { return new URL(cfg.url, location.href).origin; }
  function build(mode, view) {
    var u = new URL(cfg.url, location.href);
    u.searchParams.set(mode, '1'); u.searchParams.set('host', location.origin);
    if (view) u.hash = view; return u.href;
  }
  function emit(type, m) { (handlers[type] || []).forEach(function (f) { try { f(m); } catch (e) { console.error(e); } }); }
  function flush() { while (ready && queue.length) post(queue.shift()); }
  function post(m) { try { win && win.postMessage(m, origin()); } catch (e) { console.warn('[ButDo]', e); } }
  function send(m) { if (!win) throw new Error('ButDo: hãy gọi embed() hoặc open() trước'); ready ? post(m) : queue.push(m); }
  function ping() { clearInterval(pingT); var n = 0; pingT = setInterval(function () { if (ready || ++n > 40 || !win) return clearInterval(pingT); post({ type: 'butdo:ping' }); }, 500); }
  function request(m, replyType) {
    return new Promise(function (res, rej) {
      var id = 'r' + (++seq); m.reqId = id; waits[id] = res; send(m);
      setTimeout(function () { if (waits[id]) { delete waits[id]; rej(new Error('Bút Đỏ không trả lời (' + replyType + '). Thầy cô đã bấm “Cho phép kết nối” chưa?')); } }, 60000);
    });
  }
  g.addEventListener('message', function (e) {
    if (e.origin !== origin() || (e.source !== win)) return;
    var m = e.data || {}; if (typeof m.type !== 'string' || m.type.indexOf('butdo:') !== 0) return;
    if (m.type === 'butdo:ready') { if (ready) return; ready = true; flush(); }
    if (m.reqId && waits[m.reqId]) { waits[m.reqId](m); delete waits[m.reqId]; }
    emit(m.type.slice(6), m);
  });
  g.ButDo = {
    config: function (o) { for (var k in o) cfg[k] = o[k]; return this; },
    /** Nhúng Bút Đỏ vào phần tử el (khung iframe chiếm hết el). */
    embed: function (el, o) {
      o = o || {}; if (frame && frame.parentNode) frame.parentNode.removeChild(frame);
      frame = document.createElement('iframe');
      frame.src = build('embed', o.view); frame.title = 'Bút Đỏ – trò chơi lớp học';
      frame.allow = 'camera; microphone; fullscreen; autoplay; clipboard-write';
      frame.setAttribute('allowfullscreen', '');
      frame.style.cssText = 'width:100%;height:100%;min-height:640px;border:0;border-radius:12px;background:#fff7f0';
      el.appendChild(frame); win = frame.contentWindow; ready = false; ping(); return frame;
    },
    /** Mở Bút Đỏ ở tab riêng (nên dùng cho Ống kính / Thẻ giấy vì cần camera). */
    open: function (view) { win = g.open(build('link', view), 'butdo'); ready = false; ping(); return win; },
    /** Gửi danh sách lớp. Lớp trùng tên được cập nhật, giữ nguyên ảnh và thống kê cũ. */
    importClasses: function (classes) { return request({ type: 'butdo:import', classes: classes }, 'imported'); },
    /** Chuyển màn hình: stage | wheel | lens | pair | paper | stats | classes | questions */
    openView: function (view, className) { return request({ type: 'butdo:open', view: view, className: className }, 'opened'); },
    getStats: function (className) { return request({ type: 'butdo:getStats', className: className }, 'stats').then(function (m) { return m.classes; }); },
    getClasses: function () { return request({ type: 'butdo:getClasses' }, 'classes').then(function (m) { return m.classes; }); },
    /** Sự kiện: ready | session | imported | stats | denied */
    on: function (type, f) { (handlers[type] = handlers[type] || []).push(f); return this; },
    get isReady() { return ready; }
  };
})(window);
