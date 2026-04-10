#!/usr/bin/env node

/**
 * Token Audit Script
 *
 * Scans all CSS files in src/components/ to detect hardcoded design system values
 * that should be replaced with design system tokens.
 *
 * Violations are classified as:
 *  - ERROR: Critical violations (colors, spacing, font-size, font-weight, border-radius, box-shadow)
 *  - WARN: Non-critical violations (duration, opacity, transform, z-index)
 *
 * Exit codes:
 *  - 0: No errors (warnings allowed)
 *  - 1: Any errors found
 */

const fs = require('fs');
const path = require('path');

// Configuration
const COMPONENT_DIR = path.join(__dirname, '../src/components');
const ERRORS = [];
const WARNINGS = [];

// Pattern definitions
const PATTERNS = {
  // Colors
  hex: {
    pattern: /#[0-9a-fA-F]{3,8}\b/g,
    suggest: 'color token (e.g., --color-text-primary, --color-bg-primary)',
    severity: 'ERROR',
    exclude: ['transparent', 'inherit']
  },
  rgba: {
    pattern: /rgba?\s*\(/g,
    suggest: 'color or shadow token (e.g., --color-bg-primary, --shadow-sm)',
    severity: 'ERROR',
    exclude: ['transparent']
  },

  // Spacing
  spacing: {
    pattern: /(?:padding|margin|gap|top|right|bottom|left)\s*:\s*(\d+(?:\.\d+)?)(px|rem|em)\b/gi,
    suggest: 'spacing token (e.g., --space-4)',
    severity: 'ERROR',
    exclude: ['0', '0px', '0rem', '0em'],
    checkValue: true
  },

  // Typography - font-size
  fontSize: {
    pattern: /font-size\s*:\s*(\d+(?:\.\d+)?(?:px|rem|em))\b/gi,
    suggest: 'typography token (e.g., --text-base, --text-lg)',
    severity: 'ERROR',
    exclude: ['0', '0px'],
    checkValue: true
  },

  // Typography - font-weight
  fontWeight: {
    pattern: /font-weight\s*:\s*(\d+)\b/gi,
    suggest: 'font-weight token (e.g., --font-weight-regular, --font-weight-bold)',
    severity: 'ERROR',
    exclude: [],
    checkValue: true
  },

  // Typography - font-family
  fontFamily: {
    pattern: /font-family\s*:\s*([^;]+)(?:;|$)/gi,
    suggest: 'font-family token (e.g., --font-family)',
    severity: 'ERROR',
    exclude: ['var(']
  },

  // Border radius
  borderRadius: {
    pattern: /border-radius\s*:\s*(\d+(?:\.\d+)?)(px|rem|em)\b/gi,
    suggest: 'border-radius token (e.g., --radius-base, --radius-lg)',
    severity: 'ERROR',
    exclude: ['0', '0px', '0rem', '0em'],
    checkValue: true
  },

  // Box shadow
  boxShadow: {
    pattern: /box-shadow\s*:\s*([^;]+)(?:;|$)/gi,
    suggest: 'shadow token (e.g., --shadow-sm, --shadow-md)',
    severity: 'ERROR',
    exclude: ['none', 'var(']
  },

  // Z-index
  zIndex: {
    pattern: /z-index\s*:\s*(\d+)\b/gi,
    suggest: 'z-index token (e.g., --z-dropdown, --z-modal)',
    severity: 'WARN',
    checkValue: true
  },

  // Animation duration
  duration: {
    pattern: /\b(0\.\d+s|\d+m?s)\b/g,
    suggest: 'duration token (e.g., --duration-fast, --duration-normal)',
    severity: 'WARN',
    exclude: ['0s', '0ms']
  },

  // Opacity
  opacity: {
    pattern: /opacity\s*:\s*(0(?:\.\d+)?)\b/gi,
    suggest: 'opacity token (e.g., --opacity-50, --opacity-80)',
    severity: 'WARN',
    exclude: ['0', '0.0', '1'],
    checkValue: true
  },

  // Transform
  transform: {
    pattern: /transform\s*:\s*([^;]+(?:scale|translate)[^;]*)/gi,
    suggest: 'transform token (e.g., --transform-scale-md)',
    severity: 'WARN',
    exclude: ['var(']
  }
};

/**
 * Check if a line should be skipped (is a token definition)
 */
function isTokenDefinition(line) {
  // Skip :root blocks and lines with CSS variable definitions
  return line.trim().startsWith(':root') ||
         line.includes('--') && line.includes(':') ||
         line.trim() === '}';
}

/**
 * Check if a value uses a CSS variable
 */
function usesVariable(value) {
  return value && value.includes('var(');
}

/**
 * Check if a value should be excluded
 */
function shouldExclude(value, excludeList) {
  if (!excludeList || excludeList.length === 0) return false;
  const normalizedValue = value.toString().trim().toLowerCase();
  return excludeList.some(exclude => normalizedValue === exclude.toLowerCase());
}

/**
 * Check if line matches any of the error/warn patterns
 */
function checkLine(line, lineNumber, filePath) {
  // Skip token definitions
  if (isTokenDefinition(line)) {
    return;
  }

  // Skip comments
  if (line.trim().startsWith('/*') || line.trim().startsWith('//')) {
    return;
  }

  // Check hex colors
  let match;
  const hexMatches = [...line.matchAll(PATTERNS.hex.pattern)];
  hexMatches.forEach(m => {
    if (!usesVariable(line.substring(Math.max(0, m.index - 20), m.index + m[0].length))) {
      ERRORS.push({
        file: filePath,
        line: lineNumber,
        severity: PATTERNS.hex.severity,
        violation: m[0],
        suggest: PATTERNS.hex.suggest
      });
    }
  });

  // Check rgba/rgb
  if (PATTERNS.rgba.pattern.test(line) && !usesVariable(line)) {
    const rgbaMatches = [...line.matchAll(/rgba?\([^)]+\)/g)];
    rgbaMatches.forEach(m => {
      WARNINGS.push({
        file: filePath,
        line: lineNumber,
        severity: PATTERNS.rgba.severity,
        violation: m[0],
        suggest: PATTERNS.rgba.suggest
      });
    });
  }

  // Check spacing (padding, margin, gap, top, right, bottom, left)
  const spacingMatches = [...line.matchAll(/(?:padding|margin|gap|top|right|bottom|left)\s*:\s*(\d+(?:\.\d+)?)(px|rem|em)\b/gi)];
  spacingMatches.forEach(m => {
    const value = m[1];
    if (!shouldExclude(value, PATTERNS.spacing.exclude) && !usesVariable(line.substring(Math.max(0, m.index - 10), m.index + m[0].length))) {
      ERRORS.push({
        file: filePath,
        line: lineNumber,
        severity: PATTERNS.spacing.severity,
        violation: m[0],
        suggest: PATTERNS.spacing.suggest
      });
    }
  });

  // Check font-size
  const fontSizeMatches = [...line.matchAll(/font-size\s*:\s*(\d+(?:\.\d+)?(?:px|rem|em))\b/gi)];
  fontSizeMatches.forEach(m => {
    const value = m[1];
    if (!shouldExclude(value, PATTERNS.fontSize.exclude) && !usesVariable(line.substring(Math.max(0, m.index - 10), m.index + m[0].length))) {
      ERRORS.push({
        file: filePath,
        line: lineNumber,
        severity: PATTERNS.fontSize.severity,
        violation: m[0],
        suggest: PATTERNS.fontSize.suggest
      });
    }
  });

  // Check font-weight (numeric only)
  const fontWeightMatches = [...line.matchAll(/font-weight\s*:\s*(\d+)\b/gi)];
  fontWeightMatches.forEach(m => {
    const value = m[1];
    if (!usesVariable(line.substring(Math.max(0, m.index - 10), m.index + m[0].length))) {
      ERRORS.push({
        file: filePath,
        line: lineNumber,
        severity: PATTERNS.fontWeight.severity,
        violation: m[0],
        suggest: PATTERNS.fontWeight.suggest
      });
    }
  });

  // Check font-family (skip if already using var())
  if (!/font-family\s*:\s*var\(/i.test(line)) {
    const fontFamilyMatches = [...line.matchAll(/font-family\s*:\s*([^;{}]+)/gi)];
    fontFamilyMatches.forEach(m => {
      const value = m[1];
      if (!value.toLowerCase().includes('var(')) {
        ERRORS.push({
          file: filePath,
          line: lineNumber,
          severity: PATTERNS.fontFamily.severity,
          violation: m[0].trim(),
          suggest: PATTERNS.fontFamily.suggest
        });
      }
    });
  }

  // Check border-radius
  const borderRadiusMatches = [...line.matchAll(/border-radius\s*:\s*(\d+(?:\.\d+)?)(px|rem|em)\b/gi)];
  borderRadiusMatches.forEach(m => {
    const value = m[1];
    if (!shouldExclude(value, PATTERNS.borderRadius.exclude) && !usesVariable(line.substring(Math.max(0, m.index - 10), m.index + m[0].length))) {
      ERRORS.push({
        file: filePath,
        line: lineNumber,
        severity: PATTERNS.borderRadius.severity,
        violation: m[0],
        suggest: PATTERNS.borderRadius.suggest
      });
    }
  });

  // Check box-shadow (skip if using var() or is 'none')
  if (!/box-shadow\s*:\s*(?:none|var\()/i.test(line)) {
    const boxShadowMatches = [...line.matchAll(/box-shadow\s*:\s*([^;{}]+)(?:;|$)/gi)];
    boxShadowMatches.forEach(m => {
      const value = m[1].trim();
      if (value !== 'none' && !value.includes('var(')) {
        ERRORS.push({
          file: filePath,
          line: lineNumber,
          severity: PATTERNS.boxShadow.severity,
          violation: m[0].trim(),
          suggest: PATTERNS.boxShadow.suggest
        });
      }
    });
  }

  // Check z-index
  const zIndexMatches = [...line.matchAll(/z-index\s*:\s*(\d+)\b/gi)];
  zIndexMatches.forEach(m => {
    if (!usesVariable(line.substring(Math.max(0, m.index - 10), m.index + m[0].length))) {
      WARNINGS.push({
        file: filePath,
        line: lineNumber,
        severity: PATTERNS.zIndex.severity,
        violation: m[0],
        suggest: PATTERNS.zIndex.suggest
      });
    }
  });

  // Check animation duration
  const durationMatches = [...line.matchAll(/(?:transition|animation)[^;]*\b(0\.\d+s|\d+m?s)\b/gi)];
  durationMatches.forEach(m => {
    const value = m[1];
    if (!shouldExclude(value, PATTERNS.duration.exclude) && !usesVariable(line)) {
      WARNINGS.push({
        file: filePath,
        line: lineNumber,
        severity: PATTERNS.duration.severity,
        violation: m[0],
        suggest: PATTERNS.duration.suggest
      });
    }
  });

  // Check opacity
  const opacityMatches = [...line.matchAll(/opacity\s*:\s*(0(?:\.\d+)?|1)\b/gi)];
  opacityMatches.forEach(m => {
    const value = m[1];
    if (!shouldExclude(value, ['0', '0.0', '1']) && !usesVariable(line.substring(Math.max(0, m.index - 10), m.index + m[0].length))) {
      WARNINGS.push({
        file: filePath,
        line: lineNumber,
        severity: PATTERNS.opacity.severity,
        violation: m[0],
        suggest: PATTERNS.opacity.suggest
      });
    }
  });

  // Check transform (skip if using var())
  if (!/transform\s*:\s*var\(/i.test(line)) {
    const transformMatches = [...line.matchAll(/transform\s*:\s*([^;{}]+(?:scale|translate)[^;{}]*)/gi)];
    transformMatches.forEach(m => {
      const value = m[1];
      if (!value.includes('var(')) {
        WARNINGS.push({
          file: filePath,
          line: lineNumber,
          severity: PATTERNS.transform.severity,
          violation: m[0].trim(),
          suggest: PATTERNS.transform.suggest
        });
      }
    });
  }
}

/**
 * Recursively scan directory for CSS files
 */
function scanDirectory(dir) {
  let files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(scanDirectory(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.css')) {
      files.push(fullPath);
    }
  }

  return files;
}

/**
 * Process a single CSS file
 */
function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n');

    lines.forEach((line, index) => {
      checkLine(line, index + 1, filePath);
    });
  } catch (err) {
    console.error(`Error reading file ${filePath}:`, err.message);
  }
}

/**
 * Main execution
 */
function main() {
  // Check if components directory exists
  if (!fs.existsSync(COMPONENT_DIR)) {
    console.error(`Component directory not found: ${COMPONENT_DIR}`);
    process.exit(1);
  }

  // Scan for CSS files
  const cssFiles = scanDirectory(COMPONENT_DIR);

  if (cssFiles.length === 0) {
    console.log('No CSS files found in src/components/');
    process.exit(0);
  }

  // Process each file
  cssFiles.forEach(file => {
    processFile(file);
  });

  // Sort by file and line number
  const allViolations = [...ERRORS, ...WARNINGS].sort((a, b) => {
    if (a.file !== b.file) return a.file.localeCompare(b.file);
    return a.line - b.line;
  });

  // Output violations
  if (allViolations.length > 0) {
    console.log('\n╔════════════════════════════════════════════════════════════════╗');
    console.log('║               TOKEN AUDIT RESULTS                               ║');
    console.log('╚════════════════════════════════════════════════════════════════╝\n');

    allViolations.forEach(violation => {
      const relativePath = path.relative(process.cwd(), violation.file);
      const icon = violation.severity === 'ERROR' ? '❌' : '⚠️ ';
      const bracket = violation.severity === 'ERROR' ? '[ERROR]' : '[WARN]';

      console.log(`${relativePath}:${violation.line} ${bracket}`);
      console.log(`  Found: "${violation.violation}"`);
      console.log(`  Use:   ${violation.suggest}\n`);
    });
  }

  // Summary
  const errorCount = ERRORS.length;
  const warningCount = WARNINGS.length;

  console.log('╔════════════════════════════════════════════════════════════════╗');
  console.log(`║  SUMMARY: ${errorCount} error(s), ${warningCount} warning(s)`.padEnd(65) + '║');
  console.log('╚════════════════════════════════════════════════════════════════╝\n');

  // Exit with appropriate code
  process.exit(errorCount > 0 ? 1 : 0);
}

main();
