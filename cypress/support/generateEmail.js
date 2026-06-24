export function generateRandomEmail(prefix = 'user') {
  const timestamp = Date.now().toString().slice(-3); 
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0'); 
  return `${prefix}_${timestamp}_${random}@example.com`;
}

export function generateRandomName(prefix = 'Nom') {
  const timestamp = Date.now().toString().slice(-3);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}_${timestamp}_${random}`;
}
