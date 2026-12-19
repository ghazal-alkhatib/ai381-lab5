import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8888';
const contracts = ['month-to-month', 'one-year', 'two-year'];
const internet = ['dsl', 'fiber', 'none'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

export const options = {
  stages: [
    { duration: '1m', target: 50 },
    { duration: '3m', target: 50 },
    { duration: '1m', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<250'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const customer = {
    tenure_months: Math.floor(Math.random() * 72),
    monthly_charges: Math.round((20 + Math.random() * 100) * 100) / 100,
    contract: pick(contracts),
    internet_service: pick(internet),
    support_calls: Math.floor(Math.random() * 8),
  };
  const res = http.post(`${BASE_URL}/predict`, JSON.stringify(customer), {
    headers: { 'Content-Type': 'application/json' },
  });
  check(res, { 'status is 200': (r) => r.status === 200 });
}
