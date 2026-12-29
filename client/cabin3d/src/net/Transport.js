/**
 * Transport interface shared by LocalTransport (standalone) and SocketTransport (GPT cloud).
 */

export class BaseTransport {
  constructor() {
    this._stateListeners = [];
    this._resultListeners = [];
    this._statusListeners = [];
  }

  onState(fn) {
    this._stateListeners.push(fn);
  }

  onResult(fn) {
    this._resultListeners.push(fn);
  }

  onStatus(fn) {
    this._statusListeners.push(fn);
  }

  _emitState(snapshot) {
    for (const fn of this._stateListeners) fn(snapshot);
  }

  _emitResult(result) {
    for (const fn of this._resultListeners) fn(result);
  }

  _emitStatus(status) {
    for (const fn of this._statusListeners) fn(status);
  }
}
