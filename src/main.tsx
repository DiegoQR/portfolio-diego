import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './app';
import './styles/index.css';

const rootElement = document.getElementById('root');

if (!rootElement) throw new Error('The application root element is missing.');

const app = <StrictMode><App /></StrictMode>;
if (rootElement.firstElementChild) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
