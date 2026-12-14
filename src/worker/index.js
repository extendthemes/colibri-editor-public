import Worker from '@/worker/main.worker';
import UtilityWorkerClass from '@/worker/utility.worker';

class ColibriWorker {
  constructor(workerClass) {
    this._callIds = 0;
    this._calls = {};
    this._worker = new workerClass();
    this._worker.addEventListener('message', event => {
      let data = event.data;
      if (data.id) {
        this._calls[data.id].resolve(data.result);
      }
    });
    return this;
  }

  async call(action, ...args) {
    this._callIds++;

    let id = this._callIds;
    this._worker.postMessage({
      id,
      action,
      args,
    });

    return new Promise((resolve, reject) => {
      this._calls[id] = { resolve, reject };
    });
  }
}

class UtilityWorker {
  async call(action, ...args) {
    this._calls = {};
    this._worker = new UtilityWorkerClass();
    let id = 1;

    this._worker.addEventListener('message', event => {
      let data = event.data;
      if (data.id) {
        this._calls[data.id].resolve(data.result);
        this._worker.terminate();
      }
    });

    this._worker.postMessage({
      id,
      action,
      args,
    });

    return new Promise((resolve, reject) => {
      this._calls[id] = { resolve, reject };
    });
  }
}

const colibriWorker = new ColibriWorker(Worker);

export { colibriWorker, UtilityWorker };
