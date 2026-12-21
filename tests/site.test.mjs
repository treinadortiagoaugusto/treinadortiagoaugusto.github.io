import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const distDir = join(process.cwd(), 'dist');
const indexHtmlPath = join(distDir, 'index.html');

function collectFiles(dir) {
  const entries = readdirSync(dir);
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...collectFiles(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

describe('Build estático e integridade do site (US-01)', () => {
  it('gera dist/index.html, favicon.svg e robots.txt', () => {
    assert.ok(existsSync(indexHtmlPath), 'dist/index.html deve existir após astro build');
    assert.ok(existsSync(join(distDir, 'favicon.svg')), 'dist/favicon.svg deve existir');
    assert.ok(existsSync(join(distDir, 'robots.txt')), 'dist/robots.txt deve existir');
  });

  it('atende requisitos semânticos e de acessibilidade fundamentais no HTML', () => {
    const html = readFileSync(indexHtmlPath, 'utf-8');
    assert.match(html, /<!DOCTYPE html>/i, 'Deve conter DOCTYPE HTML5');
    assert.match(html, /<html[^>]+lang="pt-BR"/i, 'Deve declarar lang="pt-BR"');
    assert.match(html, /<meta[^>]+name="viewport"/i, 'Deve declarar viewport responsivo');
    assert.match(html, /<title>[^<]*Tiago Augusto[^<]*<\/title>/i, 'Deve conter título oficial');
    assert.match(
      html,
      /rel="canonical"[^>]+href="https:\/\/treinadortiagoaugusto\.github\.io\/"/i,
      'Deve conter URL canônica do GitHub Pages'
    );

    const h1Matches = html.match(/<h1[\s>]/gi) ?? [];
    assert.equal(h1Matches.length, 1, 'Deve existir exatamente um <h1> na página inicial');
    assert.match(html, /<header[\s>]/i, 'Deve conter landmark <header>');
    assert.match(html, /<main[\s>]/i, 'Deve conter landmark <main>');
    assert.match(html, /<footer[\s>]/i, 'Deve conter landmark <footer>');
    assert.match(html, /href="#conteudo-principal"/i, 'Deve conter skip link para o conteúdo principal');
  });

  it('não expõe credenciais, .env ou caminhos de midia-entrada no bundle dist/', () => {
    const forbiddenPatterns = [/API_KEY_GITHUB/i, /ghp_[A-Za-z0-9]{20,}/, /github_pat_[A-Za-z0-9_]{20,}/, /midia-entrada\//i];
    const files = collectFiles(distDir);
    assert.ok(files.length > 0, 'dist/ deve conter arquivos gerados');

    for (const file of files) {
      if (/\.(html|css|js|mjs|json|txt|xml|svg)$/i.test(file)) {
        const content = readFileSync(file, 'utf-8');
        for (const pattern of forbiddenPatterns) {
          assert.doesNotMatch(
            content,
            pattern,
            `Arquivo gerado ${file} não deve conter padrão proibido ${pattern}`
          );
        }
      }
    }
  });
});
