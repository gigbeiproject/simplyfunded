testDir: 'tests',
use: {
  headless: true,
},
reporter: 'dot',
webServer: {
  command: 'npm run start',
  port: 3000,
},
timeout: 30000,
expect: {
  timeout: 5000,
}