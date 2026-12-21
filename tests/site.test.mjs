import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const distDir = join(process.cwd(), 'dist');
const indexHtmlPath = join(distDir, 'index.html');
const dashboardHtmlPath = join(distDir, 'dashboard', 'index.html');
const privacyHtmlPath = join(distDir, 'privacidade', 'index.html');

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

describe('Dashboard online da Sprint (/dashboard/ — US-02)', () => {
  it('gera dist/dashboard/index.html com canonical e meta robots noindex', () => {
    assert.ok(existsSync(dashboardHtmlPath), 'dist/dashboard/index.html deve existir após astro build');
    const html = readFileSync(dashboardHtmlPath, 'utf-8');
    assert.match(
      html,
      /rel="canonical"[^>]+href="https:\/\/treinadortiagoaugusto\.github\.io\/dashboard\/"/i,
      'Deve conter URL canônica /dashboard/'
    );
    assert.match(
      html,
      /<meta[^>]+name="robots"[^>]+content="noindex, nofollow"/i,
      'Dashboard deve declarar noindex, nofollow para não concorrer com o portfólio no Google'
    );
  });

  it('exibe barra de progresso acessível, links das Issues #1-#5 e checklist de insumos', () => {
    const html = readFileSync(dashboardHtmlPath, 'utf-8');
    const h1Matches = html.match(/<h1[\s>]/gi) ?? [];
    assert.equal(h1Matches.length, 1, 'Deve existir exatamente um <h1> no dashboard');
    assert.match(html, /<progress[^>]+id="sprint-progress"[^>]+max="100"/i, 'Deve usar <progress> nativo acessível');
    assert.match(html, /aria-labelledby="sprint-progress-label"/i, 'Barra de progresso deve estar rotulada');

    for (let issue = 1; issue <= 5; issue += 1) {
      assert.match(
        html,
        new RegExp(`https://github\\.com/treinadortiagoaugusto/treinadortiagoaugusto\\.github\\.io/issues/${issue}`),
        `Dashboard deve conter link direto para a Issue #${issue}`
      );
    }

    assert.match(html, /Checklist de Insumos/i, 'Deve exibir seção de checklist de insumos do PO');
    assert.match(html, /Aguardando envio/i, 'Deve listar insumos pendentes');
    assert.match(html, /Recebidos/i, 'Deve listar insumos recebidos');
  });

  it('mantém home sem meta noindex e com link para /dashboard/', () => {
    const homeHtml = readFileSync(indexHtmlPath, 'utf-8');
    assert.doesNotMatch(homeHtml, /name="robots"[^>]+noindex/i, 'A página inicial não deve ter noindex');
    assert.match(homeHtml, /href="\/dashboard\/"/i, 'A página inicial deve linkar para /dashboard/');
  });
});

describe('Identidade visual e seções institucionais (US-03)', () => {
  it('renderiza todas as seções institucionais com âncoras e FAQ nativo acessível', () => {
    const html = readFileSync(indexHtmlPath, 'utf-8');

    for (const id of ['sobre', 'metodologia', 'modalidades', 'faq', 'contato']) {
      assert.match(html, new RegExp(`<section[^>]+id="${id}"`, 'i'), `Deve conter seção #${id}`);
    }

    const faqItems = html.match(/<details[^>]+name="faq-tiago"/gi) ?? [];
    assert.ok(faqItems.length >= 5, 'Deve renderizar pelo menos 5 perguntas no acordeão nativo do FAQ');
    for (const [, summaryInner] of html.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/gi)) {
      assert.doesNotMatch(
        summaryInner,
        /<h[1-6][\s>]/i,
        'Não deve aninhar headings dentro de <summary>'
      );
    }
  });

  it('otimiza a logo acima da dobra com loading="eager", fetchpriority="high" e dimensões explícitas', () => {
    const html = readFileSync(indexHtmlPath, 'utf-8');
    const logoImgs = html.match(/<img[^>]+alt="[^"]*TA Personal Trainer[^"]*"[^>]*>/gi) ?? [];
    assert.ok(logoImgs.length >= 2, 'Logo oficial TA deve aparecer no cabeçalho e no Hero');

    for (const tag of logoImgs) {
      assert.match(tag, /loading="eager"/i, 'Logo acima da dobra deve usar loading="eager"');
      assert.match(tag, /fetchpriority="high"/i, 'Logo acima da dobra deve usar fetchpriority="high"');
      assert.match(tag, /width="\d+"/i, 'Logo deve declarar width explícito');
      assert.match(tag, /height="\d+"/i, 'Logo deve declarar height explícito');
    }
  });

  it('gera CSS com scroll-margin-top para compensar o cabeçalho sticky', () => {
    const cssFiles = collectFiles(distDir).filter((file) => file.endsWith('.css'));
    assert.ok(cssFiles.length > 0, 'Deve gerar ao menos um arquivo CSS em dist/');
    const combinedCss = cssFiles.map((file) => readFileSync(file, 'utf-8')).join('\n');
    assert.match(combinedCss, /scroll-margin-top/i, 'CSS deve definir scroll-margin-top para seções ancoradas');
  });
});

describe('Pipeline de mídia otimizada e galeria (US-04)', () => {
  it('renderiza seção #galeria com vídeo biomecânico acessível e lightbox <dialog> nativo', () => {
    const html = readFileSync(indexHtmlPath, 'utf-8');
    assert.match(html, /<section[^>]+id="galeria"/i, 'Deve conter seção #galeria');
    assert.match(
      html,
      /<video[^>]+preload="metadata"[^>]*>/i,
      'Vídeo deve usar preload="metadata" para não impactar LCP'
    );
    assert.match(
      html,
      /<video[^>]+poster="\/media\/crucifixo-poster\.webp"/i,
      'Vídeo deve declarar poster WebP otimizado'
    );
    assert.match(html, /<video[^>]+width="\d+"[^>]+height="\d+"/i, 'Vídeo deve declarar width e height para evitar CLS');
    assert.match(
      html,
      /<dialog[^>]+id="galeria-lightbox"[^>]+closedby="any"/i,
      'Lightbox deve usar <dialog> nativo com closedby="any"'
    );

    const triggers = html.match(/<button[^>]+data-lightbox-trigger="\d+"/gi) ?? [];
    assert.ok(triggers.length >= 4, 'Deve haver pelo menos 4 botões semânticos de miniatura na galeria');

    const lazyImgs = html.match(/<img[^>]+loading="lazy"[^>]*>/gi) ?? [];
    assert.ok(lazyImgs.length >= 4, 'Fotos da galeria fora da dobra devem usar loading="lazy"');
    for (const tag of lazyImgs) {
      assert.match(tag, /width="\d+"/i, 'Imagem lazy deve declarar width');
      assert.match(tag, /height="\d+"/i, 'Imagem lazy deve declarar height');
    }
  });

  it('mantém vídeo abaixo de 5 MB, poster existente e imagens em dist/_astro/ abaixo de 300 KB', () => {
    const videoPath = join(distDir, 'media', 'crucifixo-polia.mp4');
    const posterPath = join(distDir, 'media', 'crucifixo-poster.webp');

    assert.ok(existsSync(videoPath), 'dist/media/crucifixo-polia.mp4 deve existir');
    assert.ok(existsSync(posterPath), 'dist/media/crucifixo-poster.webp deve existir');

    const videoBytes = statSync(videoPath).size;
    assert.ok(
      videoBytes < 5 * 1024 * 1024,
      `Vídeo deve pesar menos de 5 MB (atual: ${(videoBytes / 1024 / 1024).toFixed(2)} MB)`
    );

    const astroDir = join(distDir, '_astro');
    const astroFiles = existsSync(astroDir) ? collectFiles(astroDir) : [];
    const imageFiles = astroFiles.filter((f) => /\.(webp|avif|png|jpe?g)$/i.test(f));
    assert.ok(imageFiles.length >= 4, 'Deve gerar imagens otimizadas em dist/_astro/');

    for (const imgFile of imageFiles) {
      const bytes = statSync(imgFile).size;
      assert.ok(
        bytes < 300 * 1024,
        `Imagem otimizada ${imgFile} não pode exceder 300 KB (atual: ${(bytes / 1024).toFixed(1)} KB)`
      );
    }
  });
});

describe('Conversão (WhatsApp), SEO/OpenGraph e Conformidade LGPD (US-05)', () => {
  it('gera og-image.jpg (< 200 KB), sitemap.xml (sem /dashboard/) e robots.txt com Sitemap', () => {
    const ogImagePath = join(distDir, 'og-image.jpg');
    const sitemapPath = join(distDir, 'sitemap.xml');
    const robotsPath = join(distDir, 'robots.txt');

    assert.ok(existsSync(ogImagePath), 'dist/og-image.jpg deve existir');
    assert.ok(statSync(ogImagePath).size < 200 * 1024, 'og-image.jpg deve pesar menos de 200 KB');

    assert.ok(existsSync(sitemapPath), 'dist/sitemap.xml deve existir');
    const sitemap = readFileSync(sitemapPath, 'utf-8');
    assert.match(sitemap, /https:\/\/treinadortiagoaugusto\.github\.io\//);
    assert.match(sitemap, /https:\/\/treinadortiagoaugusto\.github\.io\/privacidade\//);
    assert.doesNotMatch(sitemap, /\/dashboard\//, 'sitemap.xml não deve listar /dashboard/ (noindex)');

    const robots = readFileSync(robotsPath, 'utf-8');
    assert.match(
      robots,
      /Sitemap:\s*https:\/\/treinadortiagoaugusto\.github\.io\/sitemap\.xml/i,
      'robots.txt deve referenciar sitemap.xml'
    );
  });

  it('renderiza CTAs WhatsApp válidos, OpenGraph/Twitter e JSON-LD factual na Home', () => {
    const html = readFileSync(indexHtmlPath, 'utf-8');
    assert.match(
      html,
      /property="og:image"[^>]+content="https:\/\/treinadortiagoaugusto\.github\.io\/og-image\.jpg"/i,
      'Deve declarar og:image com URL absoluta'
    );
    assert.match(html, /name="twitter:card"[^>]+content="summary_large_image"/i, 'Deve declarar twitter:card');
    assert.match(html, /id="whatsapp-float"/i, 'Home deve renderizar botão flutuante WhatsApp');

    const waLinks = html.match(/href="https:\/\/wa\.me\/\d{10,15}\?text=[^"]+"/gi) ?? [];
    assert.ok(waLinks.length >= 5, 'Home deve conter links wa.me válidos com mensagem pré-preenchida');

    const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    assert.ok(jsonLdMatch, 'Home deve incluir bloco JSON-LD estruturado');
    const parsed = JSON.parse(jsonLdMatch[1]);
    assert.equal(parsed['@type'], 'Person', 'JSON-LD deve declarar @type Person');
    assert.equal(parsed.url, 'https://treinadortiagoaugusto.github.io/');
    if ('sameAs' in parsed) {
      assert.ok(Array.isArray(parsed.sameAs) && parsed.sameAs.length > 0, 'sameAs não pode estar vazio');
    }

    assert.match(html, /href="\/privacidade\/"/i, 'Rodapé deve conter link para /privacidade/');
  });

  it('gera página /privacidade/ (LGPD) e omite botão flutuante em /dashboard/ e /privacidade/', () => {
    assert.ok(existsSync(privacyHtmlPath), 'dist/privacidade/index.html deve existir');
    const privacyHtml = readFileSync(privacyHtmlPath, 'utf-8');
    const h1Matches = privacyHtml.match(/<h1[\s>]/gi) ?? [];
    assert.equal(h1Matches.length, 1, '/privacidade/ deve ter exatamente um <h1>');
    assert.match(privacyHtml, /LGPD/i, '/privacidade/ deve tratar explicitamente da LGPD');
    assert.match(
      privacyHtml,
      /rel="canonical"[^>]+href="https:\/\/treinadortiagoaugusto\.github\.io\/privacidade\/"/i
    );
    assert.doesNotMatch(privacyHtml, /id="whatsapp-float"/i, '/privacidade/ não deve exibir botão flutuante');

    const dashboardHtml = readFileSync(dashboardHtmlPath, 'utf-8');
    assert.doesNotMatch(dashboardHtml, /id="whatsapp-float"/i, '/dashboard/ não deve exibir botão flutuante');
    assert.doesNotMatch(dashboardHtml, /application\/ld\+json/i, '/dashboard/ não deve emitir JSON-LD da Home');
  });
});
