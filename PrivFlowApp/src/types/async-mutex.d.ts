declare module 'async-mutex' {
  export class Mutex {
    acquire(): Promise<() => void>;
  }
}
