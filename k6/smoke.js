
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '30s',
  thresholds: {
    http_req_duration: ['p(95)<200'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate==1']
  }
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export default function () {
  const response = http.get(`${BASE_URL}/leads`);

  check(response, {
    'status HTTP 200': (r) => r.status === 200,
    'retorna lista de leads': (r) => {
      try {
        return Array.isArray(r.json());
      } catch {
        return false;
      }
    }
  });

  sleep(1);
}
