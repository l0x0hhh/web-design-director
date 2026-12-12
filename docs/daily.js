// 商品区与花篮共用本页的选购数量，刷新后重置演示。
(() => {
  const products = [
    { name: '柠檬晴天', variety: '非洲菊 · 小雏菊', price: 39, position: 'left top', alt: '亮黄色的非洲菊和小白雏菊' },
    { name: '蜜桃来信', variety: '珊瑚粉郁金香', price: 69, position: 'right top', alt: '一束珊瑚粉色郁金香' },
    { name: '蓝莓气泡', variety: '雾蓝绣球', price: 79, position: 'left bottom', alt: '饱满的淡蓝色绣球花' },
    { name: '青柠白茶', variety: '洋桔梗 · 尤加利', price: 49, position: 'right bottom', alt: '白色洋桔梗搭配尤加利叶' }
  ];
  const flowers = document.querySelector('#flowers');
  const selection = document.querySelector('#selection');
  const order = document.querySelector('#order');
  const notice = document.querySelector('#notice');
  const slot = document.querySelector('#slot');
  const template = document.querySelector('#flower');
  const budgets = document.querySelector('#budgets');

  function createFlower(product, container) {
    const card = template.content.firstElementChild.cloneNode(true);
    const photo = card.querySelector('.photo');
    photo.style.backgroundPosition = product.position;
    photo.setAttribute('aria-label', product.alt);
    card.querySelector('h2').textContent = product.name;
    card.querySelector('.price').textContent = '¥' + product.price;
    const variety = card.querySelector('.variety');
    variety.textContent = product.variety;
    variety.hidden = container === selection;

    for (const button of card.querySelectorAll('[data-change]')) {
      const change = Number(button.dataset.change);
      button.setAttribute('aria-label', (change > 0 ? '加一束' : '减一束') + product.name);
      button.addEventListener('click', () => {
        product.quantity += change;
        refresh();
        if (product.quantity === 0) {
          const target = container === selection ? order.querySelector('#close') : card.querySelector('.plus');
          target.focus();
        }
      });
    }
    container.append(card);
    return card;
  }

  function refresh() {
    let count = 0;
    let total = 0;
    for (const item of products) {
      count += item.quantity;
      total += item.quantity * item.price;
      item.line.hidden = item.quantity === 0;
      for (const card of [item.tile, item.line]) {
        const amount = card.querySelector('.amount');
        amount.textContent = item.quantity;
        amount.hidden = item.quantity === 0;
        card.querySelector('.minus').hidden = item.quantity === 0;
        card.querySelector('.plus').disabled = item.quantity >= 99;
      }
    }
    document.querySelector('#count').textContent = count;
    document.querySelector('#empty').hidden = count > 0;
    document.querySelector('#receipt').hidden = count === 0;
    document.querySelector('#total-count').textContent = '共 ' + count + ' 束，合计';
    document.querySelector('#total').textContent = '¥' + total;
    notice.textContent = '花篮中有 ' + count + ' 束，合计 ' + total + ' 元';
  }

  for (const item of products) {
    item.quantity = 0;
    item.tile = createFlower(item, flowers);
    item.line = createFlower(item, selection);
    item.line.hidden = true;
  }

  budgets.addEventListener('click', event => {
    const button = event.target.closest('[data-price]');
    if (!button) return;
    for (const option of budgets.children) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    const filter = button.dataset.price;
    for (const item of products) {
      item.tile.hidden = (filter === 'low' && item.price > 60) || (filter === 'high' && item.price <= 60);
    }
    notice.textContent = '已显示 ' + flowers.querySelectorAll('article:not([hidden])').length + ' 款花束';
  });

  document.querySelector('#basket').addEventListener('click', () => {
    document.querySelector('#arrival').textContent = slot.value;
    order.showModal();
  });
  document.querySelector('#close').addEventListener('click', () => order.close());
  document.querySelector('#continue').addEventListener('click', () => order.close());
})();
