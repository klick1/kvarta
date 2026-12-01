import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 5 },  // Плавно поднимаем до 5 пользователей за 30 сек
    { duration: '1m', target: 20 },  // Резко поднимаем до 20 пользователей за 1 мин
    { duration: '30s', target: 0 },  // Плавно опускаем до 0
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],  // Ошибок должно быть меньше 1%
    http_req_duration: ['p(95)<1000'], // 95% запросов должны быть быстрее 1 секунды
  },
};

export default function () {
  const res = http.get('https://kvarta-api-ikr6.onrender.com/api/health');
  check(res, { 'status 200': (r) => r.status === 200 });
  sleep(1); // Каждый виртуальный пользователь "думает" 1 секунду перед новым запросом
}