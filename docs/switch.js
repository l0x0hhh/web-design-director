// 各个示例共用的切换菜单，直接打开本地 HTML 也能跳转。
(() => {
  const trigger = document.querySelector('[data-switch]');
  const host = document.createElement('div');
  const root = host.attachShadow({mode: 'open'});
  const pages = [
    ['gift', 'A', '法式浪漫', '写一张随花卡片'],
    ['art', 'B', '极简艺术', '看一件花艺作品'],
    ['daily', 'C', '清新生活', '逛一逛今日花市']
  ];
  root.innerHTML = `
    <style>
      * {box-sizing:border-box}
      dialog {width:min(390px,92vw);border:0;background:#faf9f6;color:#262522;padding:26px;
        font:15px/1.5 system-ui,"Microsoft YaHei",sans-serif;border-radius:14px;max-height:90dvh}
      dialog::backdrop {background:#17141172}
      header, a {display:flex;align-items:center;gap:18px}
      header {justify-content:space-between;margin-bottom:14px;font-size:18px}
      button {width:40px;height:40px;cursor:pointer;border:0;background:none;font-size:26px;color:inherit}
      a {text-decoration:none;color:inherit;padding:16px 0;border-top:1px solid #deddd8}
      a:hover {text-decoration:underline;text-underline-offset:4px}
      b {font:italic 28px Georgia,serif}
      small {display:block;color:#68655f;margin-top:2px}
      i {font:13px system-ui;margin-left:auto}
      footer a {padding-bottom:0;font-size:14px}
    </style>
    <dialog class="showcase" aria-label="花店案例">
      <header>切换花店案例<button aria-label="关闭">×</button></header>
      ${pages.map(([slug, letter, style, task]) => {
        const current = location.pathname.endsWith('/' + slug + '.html');
        return `<a href="${slug}.html" ${current ? 'aria-current="page"' : ''}>
          <b>${letter}</b><span>${style}<small>${task}</small></span><i>${current ? '当前' : '↗'}</i></a>`;
      }).join('')}
      <footer><a href="index.html">←　案例总览</a></footer>
    </dialog>`;
  document.body.append(host);
  const menu = root.querySelector('dialog');
  trigger.addEventListener('click', () => menu.showModal());
  root.querySelector('button').addEventListener('click', () => menu.close());
  root.querySelector('[aria-current]').addEventListener('click', event => {
    event.preventDefault();
    menu.close();
  });
})();
