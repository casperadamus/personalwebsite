import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

// react-router v7 expects these; the bundled jsdom doesn't provide them
Object.assign(global, { TextEncoder, TextDecoder });

// canvas isn't implemented in jsdom
HTMLCanvasElement.prototype.getContext = () => null;

window.matchMedia = window.matchMedia || ((query) => ({
  matches: false, media: query, addListener() {}, removeListener() {},
  addEventListener() {}, removeEventListener() {},
}));
window.scrollTo = () => {};
