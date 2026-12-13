// Run with node scripts/check-domains.mjs after building the site.
import assert from 'node:assert/strict'
import http from 'node:http'
import next from 'next'

const app = next({ dev: false })
await app.prepare()
const server = http.createServer(app.getRequestHandler())
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))

async function check(host, path, expected) {
  const url = 'http://127.0.0.1:' + server.address().port + path
  const response = await new Promise((resolve, reject) => {
    http.get(url, { headers: { host } }, resolve).on('error', reject)
  })
  response.setEncoding('utf8')
  let body = ''
  for await (const chunk of response) body += chunk
  if (typeof expected === 'string') {
    assert.equal(response.statusCode, 308, host + path)
    assert.equal(response.headers.location, expected)
  } else {
    assert.equal(response.statusCode, 200, host + path)
    assert.match(body, expected)
  }
  console.log(response.statusCode, host + path)
  return body
}

try {
  const dev = 'asasvirtuais.dev'
  const com = 'asasvirtuais.com'
  const study = '/never-broke-architecture'
  await check(dev, '/', /Ícaro Capobianco — Full-stack engineer/)
  await check(com, '/', /Software engineering consultancy/)
  for (const domain of [dev, 'www.' + dev]) {
    await check(domain, study, 'https://' + com + study)
  }
  await check(com, study, /Ten things that never happened/)
  await check(dev, '/robots.txt', /asasvirtuais\.dev\/sitemap\.xml/)
  const personal = await check(dev, '/sitemap.xml', /asasvirtuais\.dev/)
  assert.doesNotMatch(personal, /asasvirtuais\.com/)
  const sitemap = await check(com, '/sitemap.xml', /never-broke-architecture/)
  assert.doesNotMatch(sitemap, /soberania|mvp-in-10-days/)
  for (const path of ['/soberania', '/mvp-in-10-days']) {
    await check(com, path, 'https://' + com + '/#consulting')
  }
} catch (error) {
  console.error(error.message.slice(0, 250))
  process.exitCode = 1
} finally {
  server.close()
  await app.close()
}
