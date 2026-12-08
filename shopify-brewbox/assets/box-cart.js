const cartMessage = document.querySelector('[data-cart-message]');
const shopRoot = window.Shopify?.routes?.root || '/';

const cartEndpoint = (path) => `${shopRoot}${path}`;

async function readCartResponse(response) {
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('The cart could not be updated. Please try again.');
  }

  if (!response.ok) {
    throw new Error(data.description || data.message || 'The cart could not be updated. Please try again.');
  }

  return data;
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-remove-box]');
  if (!button) return;

  const boxId = button.dataset.removeBox;
  const originalLabel = button.textContent.trim();
  button.disabled = true;
  button.textContent = 'Removing…';
  cartMessage.textContent = '';

  try {
    const cartResponse = await fetch(cartEndpoint('cart.js'), {
      headers: { Accept: 'application/json' }
    });
    const cart = await readCartResponse(cartResponse);
    const boxItems = cart.items.filter((item) => item.properties?._box_id === boxId);

    if (boxItems.length === 0) {
      throw new Error('This box is no longer in your cart. Refresh the page and try again.');
    }

    const updates = {};
    boxItems.forEach((item) => {
      updates[item.key] = 0;
    });

    const updateResponse = await fetch(cartEndpoint('cart/update.js'), {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ updates })
    });

    await readCartResponse(updateResponse);
    window.location.reload();
  } catch (error) {
    button.disabled = false;
    button.textContent = originalLabel;
    cartMessage.textContent = error instanceof Error
      ? error.message
      : 'The cart could not be updated. Please try again.';
  }
});
