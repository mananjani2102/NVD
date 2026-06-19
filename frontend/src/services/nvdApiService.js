
const NVD_BASE_URL = 'https://services.nvd.nist.gov/rest/json/cves/2.0';

const transformCve = (item) => {
  const cve = item.cve;
  if (!cve) return null;

  const description =
    cve.descriptions?.find((d) => d.lang === 'en')?.value || '';


  const cvss31 = cve.metrics?.cvssMetricV31?.[0]?.cvssData;
  const cvss30 = cve.metrics?.cvssMetricV30?.[0]?.cvssData;
  const cvss2  = cve.metrics?.cvssMetricV2?.[0]?.cvssData;
  const cvssData = cvss31 || cvss30 || cvss2;

  const severity  = cvssData?.baseSeverity || 'UNKNOWN';
  const cvssScore = cvssData?.baseScore ?? null;

  return {
    _id: cve.id,
    cveId: cve.id,
    description,
    descriptions: cve.descriptions || [],
    sourceIdentifier: cve.sourceIdentifier || '',
    severity: severity.toUpperCase(),
    cvssScore,
    publishedDate: cve.published,
    published: cve.published,
    lastModified: cve.lastModified,
    status: cve.vulnStatus || 'ANALYZED',
    vulnStatus: cve.vulnStatus || 'ANALYZED',
    
    metrics: cve.metrics,
    references: cve.references,
    weaknesses: cve.weaknesses,
    configurations: cve.configurations,
    cveTags: cve.cveTags || [],
    evaluatorComment: cve.evaluatorComment || '',
    
    // Detailed CVSS metrics for compare
    attackVector: cvssData?.attackVector || 'N/A',
    attackComplexity: cvssData?.attackComplexity || 'N/A',
    privilegesRequired: cvssData?.privilegesRequired || 'N/A',
    userInteraction: cvssData?.userInteraction || 'N/A',
    scope: cvssData?.scope || 'N/A',
    confidentiality: cvssData?.confidentialityImpact || cvssData?.confidentiality || 'N/A',
    integrity: cvssData?.integrityImpact || cvssData?.integrity || 'N/A',
    availability: cvssData?.availabilityImpact || cvssData?.availability || 'N/A',
  };
};

export const fetchNvdCves = async ({
  resultsPerPage = 20,
  startIndex = 0,
  keywordSearch = '',
  severity = '',
} = {}) => {
  const params = new URLSearchParams();
  params.set('resultsPerPage', String(resultsPerPage));
  params.set('startIndex', String(startIndex));
  if (keywordSearch.trim()) {
    params.set('keywordSearch', keywordSearch.trim());
  }
  if (severity) {
    params.set('cvssV3Severity', severity.toUpperCase());
  }

  const url = `${NVD_BASE_URL}?${params.toString()}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`NVD API returned ${response.status}`);
    }
    const json = await response.json();

    const vulnerabilities = (json.vulnerabilities || [])
      .map(transformCve)
      .filter(Boolean);

    return {
      vulnerabilities,
      totalResults: json.totalResults || 0,
      resultsPerPage: json.resultsPerPage || resultsPerPage,
      startIndex: json.startIndex || startIndex,
    };
  } catch (error) {
    console.error('[NVD API] fetchNvdCves failed:', error);
    throw new Error('NVD API unavailable. Showing cached data.');
  }
};

export const fetchNvdCveById = async (cveId) => {
  const url = `${NVD_BASE_URL}?cveId=${encodeURIComponent(cveId)}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`NVD API returned ${response.status}`);
    }
    const json = await response.json();

    const items = json.vulnerabilities || [];
    if (items.length === 0) {
      throw new Error(`CVE ${cveId} not found in NVD`);
    }

    return transformCve(items[0]);
  } catch (error) {
    console.error('[NVD API] fetchNvdCveById failed:', error);
    throw new Error('NVD API unavailable. Showing cached data.');
  }
};

export const searchNvdCves = async (keyword, resultsPerPage = 20) => {
  return fetchNvdCves({ keywordSearch: keyword, resultsPerPage });
};
