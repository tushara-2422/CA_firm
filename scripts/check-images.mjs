import { images } from '../data/images.js';

let failures = 0;
for (const [name, image] of Object.entries(images)) {
  if (!image.src.startsWith('http')) continue;
  try {
    const response = await fetch(image.src, { method: 'HEAD', signal: AbortSignal.timeout(15000) });
    const ok = response.ok && response.headers.get('content-type')?.startsWith('image/');
    if (!ok) failures += 1;
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${response.status} ${name}`);
  } catch (error) {
    failures += 1;
    console.log(`FAIL ${name}: ${error.message}`);
  }
}
console.log(failures ? `${failures} image(s) need attention.` : 'All images load.');
process.exit(failures ? 1 : 0);
