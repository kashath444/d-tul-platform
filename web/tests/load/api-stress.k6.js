import http from 'k6/http';
import { check, sleep } from 'k6';

// Export options for how to run the test
export const options = {
  stages: [
    { duration: '30s', target: 50 },  // Ramp up to 50 virtual users
    { duration: '1m', target: 50 },   // Stay at 50 VUs for 1 min (Load)
    { duration: '30s', target: 200 }, // Spike to 200 VUs for stress test
    { duration: '1m', target: 200 },  // Maintain stress
    { duration: '30s', target: 0 },   // Ramp down
  ],
  thresholds: {
    // 95% of requests must complete below 200ms
    http_req_duration: ['p(95)<200'],
    // Less than 1% of requests can fail
    http_req_failed: ['rate<0.01'], 
  },
};

const BASE_URL = __ENV.TARGET_URL || 'http://localhost:3000';

export default function () {
  // Test hitting the homepage (static render performance)
  const resHome = http.get(`${BASE_URL}/`);
  
  check(resHome, {
    'homepage status is 200': (r) => r.status === 200,
    'homepage loads under 100ms': (r) => r.timings.duration < 100,
  });

  // Simulated pause for user behavior
  sleep(1);

  // Test hitting a non-existent API route to ensure error boundaries catch it nicely
  // Wait, we can test a standard tool page
  const resTool = http.get(`${BASE_URL}/tools/cancel-score`);
  
  check(resTool, {
    'tool load status is 200 or 404 (if unbuilt)': (r) => r.status === 200 || r.status === 404,
  });

  sleep(1);
}
