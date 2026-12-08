const buildBox = document.querySelector('[data-build-box]');

if (buildBox) {
  const boxSize = Number.parseInt(buildBox.dataset.boxSize, 10);
  const productButtons = Array.from(buildBox.querySelectorAll('[data-box-item]'));
  const progress = buildBox.querySelector('[data-box-progress]');
  const summary = buildBox.querySelector('[data-box-summary]');
  const total = buildBox.querySelector('[data-box-total]');
  const submitButton = buildBox.querySelector('[data-box-submit]');
  const status = buildBox.querySelector('[data-box-status]');
  const selectedButtons = new Set();
  const shopRoot = window.Shopify?.routes?.root || '/';

  const money = (cents) => {
    return new Intl.NumberFormat(document.documentElement.lang || undefined, {
      style: 'currency',
      currency: window.Shopify?.currency?.active || 'USD'
    }).format(cents / 100);
  };

  const selectedVariant = (button) => {
    const variantField = button.closest('.build-box-card').querySelector('[data-box-variant]');
    return {
      id: variantField.value,
      price: Number.parseInt(variantField.selectedOptions?.[0]?.dataset.priceCents || variantField.dataset.priceCents, 10) || 0
    };
  };

  const updateSelection = () => {
    const selected = Array.from(selectedButtons);
    progress.textContent = `${selected.length} of ${boxSize} selected`;
    submitButton.disabled = selected.length !== boxSize;

    productButtons.forEach((button) => {
      const isSelected = selectedButtons.has(button);
      const card = button.closest('.build-box-card');
      const variantField = card.querySelector('[data-box-variant]');
      const isAvailable = button.dataset.available === 'true';
      button.setAttribute('aria-pressed', String(isSelected));
      button.disabled = !isAvailable || (!isSelected && selected.length >= boxSize);
      card.classList.toggle('is-selected', isSelected);
      variantField.disabled = !isAvailable || (!isSelected && selected.length >= boxSize);
      card.querySelector('.build-box-product-price').textContent = money(selectedVariant(button).price);
    });

    summary.replaceChildren();
    let totalCents = 0;

    selected.forEach((button) => {
      const card = button.closest('.build-box-card');
      const title = card.querySelector('.build-box-product-title').textContent.trim();
      const variantField = card.querySelector('[data-box-variant]');
      const variantTitle = variantField.selectedOptions?.[0]?.textContent.trim();
      const variant = selectedVariant(button);
      totalCents += variant.price;

      const item = document.createElement('li');
      const itemLabel = document.createElement('span');
      itemLabel.textContent = variantTitle && variantField.tagName === 'SELECT'
        ? `${title} — ${variantTitle}`
        : title;

      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'build-box-remove';
      removeButton.textContent = '×';
      removeButton.setAttribute('aria-label', `Remove ${title} from your box`);
      removeButton.addEventListener('click', () => {
        selectedButtons.delete(button);
        status.textContent = '';
        updateSelection();
      });

      item.append(itemLabel, removeButton);
      summary.append(item);
    });

    total.textContent = money(totalCents);
  };

  const responseMessage = (data, statusCode) => {
    if (typeof data?.description === 'string' && data.description) return data.description;
    if (typeof data?.message === 'string' && data.message) return data.message;
    if (typeof data?.errors === 'string' && data.errors) return data.errors;
    if (data?.errors && typeof data.errors === 'object') {
      const messages = Object.values(data.errors).flat().filter((message) => typeof message === 'string');
      if (messages.length) return messages.join(' ');
    }
    if (statusCode === 422) {
      return 'One or more selected variants are sold out or unavailable. Remove that tea or choose another variant, then try again.';
    }
    return 'We could not add your box. Please try again.';
  };

  const readResponse = async (response) => {
    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error('We could not add your box. Please try again.');
    }

    if (!response.ok) {
      throw new Error(responseMessage(data, response.status));
    }

    return data;
  };

  if (!Number.isInteger(boxSize) || boxSize < 1) {
    status.textContent = 'This box size is not valid. Please contact the store.';
    submitButton.disabled = true;
  } else {
    progress.textContent = `0 of ${boxSize} selected`;
  }

  productButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (selectedButtons.has(button)) {
        selectedButtons.delete(button);
      } else if (selectedButtons.size < boxSize) {
        selectedButtons.add(button);
      }

      status.textContent = '';
      updateSelection();
    });
  });

  buildBox.querySelectorAll('select[data-box-variant]').forEach((select) => {
    select.addEventListener('change', () => {
      status.textContent = '';
      updateSelection();
    });
  });

  submitButton.addEventListener('click', async () => {
    const selected = Array.from(selectedButtons);
    if (selected.length !== boxSize || submitButton.disabled) return;

    const boxId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const items = selected.map((button) => ({
      id: Number.parseInt(selectedVariant(button).id, 10),
      quantity: 1,
      properties: {
        _box_id: boxId,
        Box: 'Build your box'
      }
    }));

    submitButton.disabled = true;
    submitButton.textContent = 'Adding…';
    status.textContent = '';

    try {
      const response = await fetch(`${shopRoot}cart/add.js`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ items })
      });

      await readResponse(response);
      selectedButtons.clear();
      updateSelection();
      status.textContent = 'Your box was added. Opening your cart…';
      window.location.assign(`${shopRoot}cart`);
    } catch (error) {
      submitButton.disabled = false;
      status.textContent = error instanceof Error
        ? error.message
        : 'We could not add your box. Please try again.';
    } finally {
      submitButton.textContent = submitButton.dataset.label || 'Add box to cart';
    }
  });

  submitButton.dataset.label = submitButton.textContent.trim();
}
