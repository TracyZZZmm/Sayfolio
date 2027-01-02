import { createServer } from 'node:http';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { dist, readRegular, sources } from './files.mjs';

const types = {
  html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml',
};

export function serve(port = 8080) {
  const routes = new Map(sources.filter(source => !source.endsWith('/.nojekyll')).map(source => {
    const [, name] = source.split('/');
    return ['/' + name, readRegular(join(dist, name))];
  }));
  const server = createServer((request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const pathname = request.url.split('?')[0];
    const path = pathname === '/' ? '/index.html' : pathname;
    const body = routes.get(path);
    if (!body) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, {
      'Content-Type': types[path.split('.').at(-1)] + '; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    });
    response.end(request.method === 'HEAD' ? undefined : body);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const server = await serve(Number(process.env.PORT ?? 8080));
  console.log('Sayfolio: http://127.0.0.1:' + server.address().port);
}
