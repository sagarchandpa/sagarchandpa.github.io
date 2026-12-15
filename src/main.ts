const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('App container #app was not found.');
}

app.textContent = 'Portfolio setup: Vite + TypeScript is running.';
