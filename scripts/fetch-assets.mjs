import { mkdir, writeFile } from 'node:fs/promises';
const icons = ['python','java','c','cplusplus','javascript','typescript','react','nextjs','nodejs','flask','fastapi','tailwindcss','html5','php','laravel','vitejs','mongodb','mysql','git','postman','vercel','pytorch','opencv','numpy','scikitlearn','vuejs','alpinejs'];
await mkdir('public/logos', { recursive: true });
const results = await Promise.allSettled(icons.map(async name => {
  const url = `https://raw.githubusercontent.com/devicons/devicon/v2.17.0/icons/${name}/${name}-original.svg`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  const svg = await response.text();
  if (!svg.includes('<svg') || /<script|onload=/.test(svg)) throw new Error(`Invalid SVG: ${name}`);
  await writeFile(`public/logos/${name}.svg`, svg);
  console.log(`Saved ${name}`);
}));
const license = await fetch('https://raw.githubusercontent.com/devicons/devicon/v2.17.0/LICENSE');
if (license.ok) await writeFile('public/logos/DEVICON-LICENSE.txt', await license.text());
for (const result of results) if (result.status === 'rejected') console.error(result.reason);
if (results.some(r => r.status === 'rejected')) process.exitCode = 1;
