// A versão antiga do site usava este arquivo para funcionar como app.
// Agora ele só se remove e apaga o que o tradutor tinha guardado
// (sem mexer em outros sites que dividem o mesmo endereço).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    await caches.delete("tradutor-v1");
    await self.registration.unregister();
    for (const cliente of await self.clients.matchAll()) cliente.navigate(cliente.url);
  })());
});
