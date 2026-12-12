// 花卡只在浏览器内预览，切换详情时保留已输入的内容。
const editor = document.querySelector('#editor');
const message = document.querySelector('#message');
const preview = document.querySelector('#preview');
const greetings = [
  '生日快乐，愿你这一岁，有花，有爱，有许多值得期待的明天。',
  '一起走过的日子，连平常的小事都值得纪念。',
  '今天路过花店，看到这一束，忽然很想见你。'
];
document.querySelectorAll('[data-open]').forEach(button => {
  button.addEventListener('click', () => {
    button.closest('dialog')?.close();
    document.getElementById(button.dataset.open).showModal();
  });
});
document.querySelectorAll('.close').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});
document.querySelectorAll('.phrases button').forEach((button, index) => {
  button.addEventListener('click', () => {
    message.value = greetings[index];
    message.focus();
  });
});
editor.addEventListener('submit', event => {
  event.preventDefault();
  if (!message.value.trim()) {
    message.value = '';
    message.reportValidity();
    return;
  }
  document.querySelector('#words').textContent = message.value.trim();
  document.querySelector('#signature').textContent = document.querySelector('#sender').value.trim();
  editor.hidden = true;
  preview.hidden = false;
  document.querySelector('#edit').focus();
});
document.querySelector('#edit').addEventListener('click', () => {
  preview.hidden = true;
  editor.hidden = false;
  message.focus();
});
