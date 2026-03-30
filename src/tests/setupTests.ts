import '@testing-library/jest-dom';

type Store = Record<string, string>;

const localStorageStore: Store = {};
const localStorageMock = {
  getItem: jest.fn((key: string) => (key in localStorageStore ? localStorageStore[key] : null)),
  setItem: jest.fn((key: string, value: string) => {
    localStorageStore[key] = String(value);
  }),
  removeItem: jest.fn((key: string) => {
    delete localStorageStore[key];
  }),
  clear: jest.fn(() => {
    Object.keys(localStorageStore).forEach((key) => delete localStorageStore[key]);
  }),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true,
});

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

beforeEach(() => {
  jest.clearAllMocks();
  window.localStorage.clear();
  global.confirm = jest.fn(() => true);
});
