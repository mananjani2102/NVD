export const fetchKEVCatalog = async () => {
  try {
    const response = await fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent('https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json'));
    if (!response.ok) {
      throw new Error(`Failed to fetch CISA KEV: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('CISA Service Error:', error);
    throw error;
  }
};

export const getRecentKEV = async (limit = 5) => {
  const data = await fetchKEVCatalog();
  
  if (!data || !data.vulnerabilities) {
    return { vulnerabilities: [], count: 0 };
  }
  
  
  const sorted = [...data.vulnerabilities].sort((a, b) => {
    return new Date(b.dateAdded) - new Date(a.dateAdded);
  });
  
  return {
    vulnerabilities: sorted.slice(0, limit),
    count: data.count || data.vulnerabilities.length
  };
};
