const http = require('http');

const PORT = 5000;
const BASE_URL = `http://localhost:${PORT}/api`;

const routesToTest = [
  
  { method: 'POST', path: '/auth/login', body: { email: 'test@example.com', password: 'password123' } },
  { method: 'GET', path: '/jwt/profile', needsAuth: true },
  
  
  { method: 'GET', path: '/vulnerabilities' },
  { method: 'GET', path: '/vulnerabilities/status/Analyzed' },
  { method: 'GET', path: '/vulnerabilities/year/2023' },
  { method: 'GET', path: '/vulnerabilities/top/highest-score' },
  
  
  { method: 'GET', path: '/search?keyword=SQL' },
  { method: 'GET', path: '/search/cwe?keyword=test' },
  
  
  { method: 'GET', path: '/references' },
  { method: 'GET', path: '/vendors' },
  
  
  { method: 'GET', path: '/stats/total-vulnerabilities' },
  { method: 'GET', path: '/stats/cwe-count' },
  
  
  { method: 'GET', path: '/admin/dashboard', needsAuth: true }
];

let token = '';

const makeRequest = (route) => {
  return new Promise((resolve, reject) => {
    const url = new URL(BASE_URL + route.path);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: route.method,
      headers: {
        'Content-Type': 'application/json',
      }
    };
    
    if (route.needsAuth && token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        resolve({
          path: route.path,
          status: res.statusCode,
          data: data.length > 500 ? data.substring(0, 500) + '...' : data
        });
      });
    });

    req.on('error', error => {
      resolve({ path: route.path, status: 'ERROR', error: error.message });
    });

    if (route.body) {
      req.write(JSON.stringify(route.body));
    }
    req.end();
  });
};

async function runTests() {
  console.log('--- Starting Route Verification ---');
  let successCount = 0;
  
  for (const route of routesToTest) {
    const result = await makeRequest(route);
    
    
    if (route.path === '/auth/login' && result.status === 200) {
      try {
        const parsed = JSON.parse(result.data);
        if (parsed.token) token = parsed.token;
      } catch (e) {}
    }

    console.log(`[${route.method}] ${result.path} => Status: ${result.status}`);
    if (result.status >= 400 && result.status !== 401 && result.status !== 403 && result.status !== 404) {
       console.log(`   ERROR DATA: ${result.data}`);
    } else {
       successCount++;
    }
  }
  
  console.log(`\nVerification Complete. ${successCount}/${routesToTest.length} routes responded without server crash/500.`);
}

runTests();
