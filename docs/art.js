// 切换取景时同步更新放大视图和读屏状态。
const artwork = document.querySelector('#piece');
const detail = document.querySelector('#detail');
const views = document.querySelectorAll('.views button');
views.forEach(button => {
  button.addEventListener('click', () => {
    const view = button.dataset.view;
    artwork.dataset.view = view;
    document.querySelector('#detail-frame').dataset.view = view;
    views.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});
artwork.addEventListener('click', () => detail.showModal());
document.querySelector('#open-info').addEventListener('click', () => {
  document.querySelector('#info').showModal();
});
document.querySelectorAll('.close').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});
