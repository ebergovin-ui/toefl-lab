/* Durable, local queue for completed Speaking recordings. */
window.ETS_SPEECH_QUEUE = (() => {
  const records = new Map();
  const database = new Promise((resolve, reject) => {
    const request = indexedDB.open("toefl-speaking", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("recordings", {keyPath:"key"});
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  async function transact(mode, operation) {
    const db = await database;
    return new Promise((resolve, reject) => {
      const transaction = db.transaction("recordings", mode);
      const request = operation(transaction.objectStore("recordings"));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error || new Error("Speaking storage unavailable"));
    });
  }

  let grade;
  let notify;
  let running = false;
  const ready = transact("readonly", store => store.getAll()).then(jobs => {
    jobs.forEach(job => records.set(job.key,job));
  });

  async function persist(job) {
    await transact("readwrite", store => store.put(job));
    records.set(job.key,job);
    notify?.(job);
  }

  function pending(job) {
    return job.answers.findIndex((answer,index) => job.blobs[index]?.size && answer === null);
  }

  async function drain() {
    const saved = await transact("readonly", store => store.getAll());
    saved.forEach(job => records.set(job.key,job));
    for (;;) {
      const job = [...records.values()].find(entry => pending(entry)>=0);
      if(!job) return;
      const index = pending(job);
      const deadline = new AbortController();
      const timer = setTimeout(() => deadline.abort(), 210000);
      let answer;
      try {
        answer = await grade(job,index,deadline.signal);
      } catch(error) {
        answer = {error:deadline.signal.aborted ? "Проверка не ответила вовремя." : "Не удалось проверить запись."};
      } finally {
        clearTimeout(timer);
      }
      const current = records.get(job.key);
      const answers = current.answers.slice();
      answers[index] = answer;
      await persist({...current,answers});
    }
  }

  async function processQueue() {
    if(running || !grade) return;
    running = true;
    try {
      if(navigator.locks) await navigator.locks.request("toefl-speaking-grader",drain);
      else await drain();
    } finally {
      running = false;
    }
  }

  function wake() {
    void processQueue().catch(error => console.warn("Speaking queue:", error));
  }

  return {
    async start(grader,listener) {
      grade = grader;
      notify = listener;
      await ready;
      records.forEach(job => notify(job));
      wake();
    },
    async enqueue(data) {
      await ready;
      const job = {...data,key:crypto.randomUUID(),ts:Date.now(),answers:data.prompts.map(()=>null),transcripts:{}};
      await persist(job);
      wake();
      return job;
    },
    async retry(key,index,text) {
      const job = records.get(key);
      if(!job || !job.answers[index]) return;
      const answers = job.answers.slice();
      answers[index] = null;
      const transcripts = {...job.transcripts};
      if(text) transcripts[index] = text;
      await persist({...job,answers,transcripts});
      wake();
    },
    list() {
      return [...records.values()].sort((a,b)=>b.ts-a.ts);
    }
  };
})();
