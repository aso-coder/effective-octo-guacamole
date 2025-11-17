const KEY = 'catalog-products';

export function getLocalProducts() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveLocalProducts(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export async function addLocalProduct(prod) {
  // minimal validation
  if (!prod || !prod.name || !prod.slug) throw new Error('name and slug are required');
  const price = Number(prod.price ?? 0);
  const rating = Number(prod.rating ?? 0);
  const next = { id: Date.now(), rating, price, ...prod };

  // prevent duplicates across base and local by slug
  const base = await getBaseProducts();
  if (base.some(p => p.slug === next.slug)) {
    throw new Error('Ce slug existe déjà dans le catalogue de base');
  }

  const list = getLocalProducts();
  if (list.some(p => p.slug === next.slug)) throw new Error('Slug déjà utilisé dans votre navigateur');
  list.push(next);
  saveLocalProducts(list);
  // notify listeners in this tab
  window.dispatchEvent(new CustomEvent('catalog-updated'));
  return next;
}

// Dynamic import to avoid circular deps
export async function getBaseProducts() {
  const mod = await import('@/data/mock');
  return mod.products || [];
}

// MOCK-ONLY mode: return only base products (ignore local additions)
export async function getCatalogProducts() {
  const base = await getBaseProducts();
  return base;
}
