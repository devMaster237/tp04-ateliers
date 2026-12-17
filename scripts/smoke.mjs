import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';

const [url, expectedCommit, state = 'structure'] = process.argv.slice(2);
const base = new URL(url.endsWith('/') ? url : url + '/');

async function read(path) {
    const target = new URL(path, base);
    target.searchParams.set('check', expectedCommit + '-' + Date.now());
    const response = await fetch(target, { signal: AbortSignal.timeout(3000) });
    assert.equal(response.status, 200);
    return response.text();
}

for (let attempt = 1; attempt <= 12; attempt++) {
    try {
        assert.equal((await read('version.txt')).trim(), expectedCommit);
        const html = await read('index.html');
        assert.match(html, /<h1>Ateliers du campus<\/h1>/);
        assert.match(html, /<p id="inscriptions">Inscriptions (ouvertes|closes)<\/p>/);
        if (state === 'ouvertes') {
            assert.match(html, /<p id="inscriptions">Inscriptions ouvertes<\/p>/);
        }
        console.log('Vérification réussie pour ' + expectedCommit);
        break;
    } catch (error) {
        console.error('Tentative ' + attempt + ' : ' + error.message);
        if (attempt === 12) throw error;
        await sleep(5000);
    }
}