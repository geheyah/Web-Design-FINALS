const statusEl = document.getElementById('status');
const itemEl = document.getElementById('item');

function detailRow(label, value) {
  const row = el('div', 'row');
  const cell = el('dd');
  cell.append(value);
  row.append(el('dt', '', label), cell);
  return row;
}

function feeTable(fees) {
  const table = el('table');
  const head = el('tr');
  const cityHead = el('th', '', 'Ship to');
  const feeHead = el('th', 'number', 'Fee');
  cityHead.scope = 'col';
  feeHead.scope = 'col';
  head.append(cityHead, feeHead);
  table.append(head, ...fees.map(rate => {
    const row = el('tr');
    row.append(el('td', '', rate.city), el('td', 'number', peso.format(rate.fee)));
    return row;
  }));
  return table;
}

async function loadItem() {
  const item = await getJson(`/api/listings/${encodeURIComponent(pageId())}`);
  document.title = `${item.title} | Benta-ra!`;
  statusEl.remove();

  const details = el('dl');
  details.append(
    detailRow('Status', item.status),
    detailRow('Category', link(`/?category=${encodeURIComponent(item.category)}`, '', item.category)),
    detailRow('Seller', link(sellerUrl(item.seller._id), '', item.seller.name)),
    detailRow('Location', item.seller.city),
    detailRow('Delivery', deliveryText(item)),
  );

  itemEl.append(el('h2', '', item.title), el('p', 'price', peso.format(item.price)));
  if (item.description) itemEl.append(el('p', '', item.description));
  itemEl.append(details, el('h3', '', `Shipping from ${item.seller.city}`), feeTable(item.shippingFees));
  if (item.allowsPickup) itemEl.append(el('p', 'note', 'Pick up has no shipping fee'));
  itemEl.hidden = false;
}

loadItem().catch(err => {
  statusEl.textContent = err.message;
});
