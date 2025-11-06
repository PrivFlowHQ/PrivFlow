#!/usr/bin/env node

const dns = require('dns').promises;
const https = require('https');

// List of domain candidates to check
const candidates = [
  // Current name - different TLDs
  'datacove.life',
  'datacove.dev',
  'datacove.app',
  'datacove.ai',
  
  // Top consumer-clear alternatives
  'safemind.life',
  'safemind.dev',
  'safemind.app',
  
  // Runner-ups
  'orbitly.life',
  'orbitly.dev',
  
  // Strategic fit but less clear
  'privflow.life',
  'privflow.dev',
  'privflow.app',
];

// Check if domain resolves (basic availability check)
async function checkDomain(domain) {
  try {
    await dns.resolve(domain);
    return { domain, status: '❌ TAKEN (DNS resolves)' };
  } catch (error) {
    if (error.code === 'ENOTFOUND' || error.code === 'ENODATA') {
      return { domain, status: '✅ POTENTIALLY AVAILABLE (no DNS)' };
    }
    return { domain, status: `⚠️  ERROR: ${error.code}` };
  }
}

// Check HTTP/HTTPS response
function checkHTTP(domain) {
  return new Promise((resolve) => {
    const req = https.get(`https://${domain}`, { timeout: 3000 }, (res) => {
      resolve({ domain, status: '❌ TAKEN (HTTP active)' });
    });
    
    req.on('error', (error) => {
      if (error.code === 'ENOTFOUND') {
        resolve({ domain, status: '✅ POTENTIALLY AVAILABLE (no HTTP)' });
      } else {
        resolve({ domain, status: `⚠️  HTTP ERROR: ${error.code}` });
      }
    });
    
    req.on('timeout', () => {
      req.destroy();
      resolve({ domain, status: '⚠️  TIMEOUT' });
    });
  });
}

async function checkAllDomains() {
  console.log('🔍 Checking domain availability...\n');
  console.log('Note: This checks DNS/HTTP only. For accurate availability, check registrar.\n');
  console.log('=' .repeat(70));
  
  const results = [];
  
  for (const domain of candidates) {
    process.stdout.write(`Checking ${domain}...`);
    
    // Try DNS first (faster)
    const dnsResult = await checkDomain(domain);
    
    if (dnsResult.status.includes('POTENTIALLY AVAILABLE')) {
      // Double-check with HTTP
      const httpResult = await checkHTTP(domain);
      results.push(httpResult);
      console.log(`\r${httpResult.domain.padEnd(30)} ${httpResult.status}`);
    } else {
      results.push(dnsResult);
      console.log(`\r${dnsResult.domain.padEnd(30)} ${dnsResult.status}`);
    }
  }
  
  console.log('=' .repeat(70));
  console.log('\n📊 SUMMARY:\n');
  
  const available = results.filter(r => r.status.includes('AVAILABLE'));
  const taken = results.filter(r => r.status.includes('TAKEN'));
  const errors = results.filter(r => r.status.includes('ERROR') || r.status.includes('TIMEOUT'));
  
  console.log(`✅ Potentially Available: ${available.length}`);
  if (available.length > 0) {
    available.forEach(r => console.log(`   - ${r.domain}`));
  }
  
  console.log(`\n❌ Taken: ${taken.length}`);
  console.log(`⚠️  Errors/Timeouts: ${errors.length}`);
  
  console.log('\n💡 TOP RECOMMENDATIONS:');
  if (available.length > 0) {
    console.log('\nBased on availability and brand strength:\n');
    available.slice(0, 5).forEach((r, i) => {
      console.log(`${i + 1}. ${r.domain}`);
    });
  } else {
    console.log('\nNo domains found available from this list.');
    console.log('Consider variations or different TLDs.');
  }
  
  console.log('\n⚠️  NEXT STEP: Verify availability at registrar (GoDaddy, Namecheap, etc.)');
}

// Run the check
checkAllDomains().catch(console.error);
