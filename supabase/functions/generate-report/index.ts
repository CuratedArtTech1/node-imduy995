import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface Appraiser {
  full_name: string;
  firm: string;
  email: string;
  phone?: string;
  address?: string;
  license_no?: string;
  affiliations?: string[];
  standard_disclaimers?: string;
}

interface Appraisal {
  id: string;
  report_title: string;
  report_date: string;
  valuation_date: string;
  value_type: string;
  intended_use?: string;
  currency: string;
}

interface Artwork {
  artist: string;
  title: string;
  year?: string;
  medium?: string;
  dimensions?: string;
  signature?: string;
  condition_grade?: string;
  narrative?: string;
  opinion_of_value: number;
}

interface Comp {
  sale_house?: string;
  sale_name?: string;
  lot_number?: string;
  sale_date?: string;
  price_hammer?: number;
  buyers_premium?: number;
  currency?: string;
  medium?: string;
  dimensions?: string;
  citation?: string;
}

interface BibEntry {
  entry: string;
}

function generateHTMLReport(
  appraisal: Appraisal,
  appraiser: Appraiser,
  artworks: Artwork[],
  comps: Comp[],
  bibliography: BibEntry[]
): string {
  const totalValue = artworks.reduce((sum, art) => sum + Number(art.opinion_of_value), 0);

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${appraisal.report_title}</title>
  <style>
    @page { margin: 1in; }
    body {
      font-family: 'Times New Roman', Times, serif;
      font-size: 12pt;
      line-height: 1.6;
      color: #000;
      max-width: 8.5in;
      margin: 0 auto;
    }
    h1 {
      font-size: 18pt;
      font-weight: bold;
      margin: 20pt 0 10pt 0;
      text-align: center;
      page-break-after: avoid;
    }
    h2 {
      font-size: 14pt;
      font-weight: bold;
      margin: 16pt 0 8pt 0;
      border-bottom: 1px solid #333;
      page-break-after: avoid;
    }
    h3 {
      font-size: 12pt;
      font-weight: bold;
      margin: 12pt 0 6pt 0;
      page-break-after: avoid;
    }
    p {
      margin: 6pt 0;
      text-align: justify;
    }
    .cover-page {
      text-align: center;
      margin-top: 200pt;
      page-break-after: always;
    }
    .metadata {
      margin: 20pt 0;
      line-height: 1.8;
    }
    .artwork-section {
      margin: 12pt 0;
      padding: 8pt;
      border: 1px solid #ccc;
      page-break-inside: avoid;
    }
    .comp-entry {
      margin: 6pt 0;
      padding-left: 20pt;
      text-indent: -20pt;
    }
    .value {
      font-weight: bold;
      font-size: 13pt;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 10pt 0;
    }
    td {
      padding: 4pt;
      vertical-align: top;
    }
    .label {
      font-weight: bold;
      width: 30%;
    }
    .disclaimers {
      font-size: 10pt;
      margin: 12pt 0;
      padding: 12pt;
      background: #f5f5f5;
      border: 1px solid #999;
    }
    @media print {
      .cover-page { page-break-after: always; }
      h2 { page-break-after: avoid; }
      .artwork-section { page-break-inside: avoid; }
    }
  </style>
</head>
<body>

<div class="cover-page">
  <h1>${appraisal.report_title}</h1>
  <div class="metadata">
    <p><strong>Report Date:</strong> ${appraisal.report_date}</p>
    <p><strong>Valuation Date:</strong> ${appraisal.valuation_date}</p>
    <p><strong>Value Type:</strong> ${appraisal.value_type}</p>
    <p style="margin-top: 40pt;"><strong>Prepared by:</strong><br>
    ${appraiser.full_name}<br>
    ${appraiser.firm}<br>
    ${appraiser.email}${appraiser.phone ? '<br>' + appraiser.phone : ''}</p>
  </div>
</div>

<h2>1. Identification of Client & Intended Use</h2>
<p>${appraisal.intended_use || 'This appraisal has been prepared for the client\'s stated intended use as provided.'}</p>

<h2>2. Definition of Value</h2>
<p>This report provides an opinion of <strong>${appraisal.value_type}</strong> consistent with industry-standard definitions and professional appraisal standards.</p>
${appraisal.value_type === 'FMV' ? '<p><strong>Fair Market Value (FMV):</strong> The price at which the property would change hands between a willing buyer and a willing seller, neither being under any compulsion to buy or sell and both having reasonable knowledge of relevant facts, as of the valuation date and under usual market conditions.</p>' : ''}
${appraisal.value_type === 'MCV' ? '<p><strong>Marketable Cash Value (MCV):</strong> The estimated amount that could be realized upon the sale of the property in a reasonable time period under prevailing market conditions, net of normal seller\'s costs, assuming cash or cash-equivalent terms.</p>' : ''}
${appraisal.value_type === 'Insurance' ? '<p><strong>Insurance Replacement Value:</strong> The cost, at retail, to replace the property with another of like kind and quality within a reasonable period in the relevant market.</p>' : ''}

<h2>3. Object Identification & Description</h2>
${artworks.map((art, idx) => `
<div class="artwork-section">
  <h3>Item ${idx + 1}: ${art.artist}, <em>${art.title}</em></h3>
  <table>
    <tr><td class="label">Artist:</td><td>${art.artist}</td></tr>
    <tr><td class="label">Title:</td><td><em>${art.title}</em></td></tr>
    ${art.year ? `<tr><td class="label">Year:</td><td>${art.year}</td></tr>` : ''}
    ${art.medium ? `<tr><td class="label">Medium:</td><td>${art.medium}</td></tr>` : ''}
    ${art.dimensions ? `<tr><td class="label">Dimensions:</td><td>${art.dimensions}</td></tr>` : ''}
    ${art.signature ? `<tr><td class="label">Signature:</td><td>${art.signature}</td></tr>` : ''}
    ${art.condition_grade ? `<tr><td class="label">Condition:</td><td>${art.condition_grade}</td></tr>` : ''}
  </table>
  ${art.narrative ? `<p><strong>Description:</strong> ${art.narrative}</p>` : ''}
  <p class="value">Opinion of Value: ${appraisal.currency} $${Number(art.opinion_of_value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
</div>
`).join('')}

<p style="margin-top: 20pt;"><strong>Total Appraised Value: ${appraisal.currency} $${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></p>

<h2>4. Opinion of Value & Methodology</h2>
<p>The opinion of value was developed through comprehensive analysis of:</p>
<ul>
  <li>Recent market activity and comparable sales data</li>
  <li>Artist's auction history and market performance</li>
  <li>Qualitative adjustments for medium, size, date, condition, and provenance</li>
  <li>Current market context and trends</li>
</ul>
<p>The methodology applied is consistent with recognized appraisal standards and best practices in the fine art appraisal profession.</p>

<h2>5. Comparable Sales Data</h2>
${comps.length > 0 ? comps.map(c => `
<div class="comp-entry">
  <p>${c.sale_house || 'Auction House'}, <em>${c.sale_name || 'Sale'}</em>${c.lot_number ? ', Lot ' + c.lot_number : ''}${c.sale_date ? ' (' + c.sale_date + ')' : ''}${c.medium || c.dimensions ? ' — ' + [c.medium, c.dimensions].filter(Boolean).join(', ') : ''}${c.price_hammer ? '; Hammer: ' + (c.currency || 'USD') + ' $' + Number(c.price_hammer).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : ''}${c.buyers_premium ? ' (+BP: $' + Number(c.buyers_premium).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ')' : ''}.</p>
  ${c.citation ? `<p style="font-size: 10pt; font-style: italic;">${c.citation}</p>` : ''}
</div>
`).join('') : '<p>No comparable sales data provided.</p>'}

<h2>6. Assumptions & Limiting Conditions</h2>
<div class="disclaimers">
<h3>Non-Inspection & Scope</h3>
<p>The appraiser did not personally inspect the property. Identification, attribution, condition, and provenance statements are based solely on photographs, descriptions, and documents supplied by the client and/or publicly available records. The appraiser has assumed—without independent verification—that such materials are complete, authentic, and accurate. No scientific testing, conservation examination, or legal due diligence was performed unless expressly stated.</p>

<h3>Methodology & Data Sources</h3>
<p>Analyses were developed primarily from secondary-market data (e.g., auction results and published dealer information) available as of the valuation date. Price data were normalized where possible for buyer's premium, currency, and fees.</p>

<h3>Valuation Date & Market Change</h3>
<p>The opinion of value is effective only as of <strong>${appraisal.valuation_date}</strong> and under the market conditions then prevailing. Markets for the artist/genre may change at any time; subsequent events, new information, or market movements may materially affect value. The appraiser has no obligation to update this report after the valuation date.</p>

<h3>No Warranties</h3>
<p>No warranty or guarantee of condition, authenticity, authorship, title, or provenance is made or implied. Latent, undisclosed, or future conditions not evident in the materials reviewed may exist and could affect value.</p>

<h3>Reliance & Liability</h3>
<p>This report is intended only for the stated intended use and intended users; no other party may rely on it without the appraiser's prior written consent. The liability of the appraiser and ${appraiser.firm} is limited to the fee paid for this assignment; no consequential, incidental, or indirect damages are assumed.</p>

${appraiser.standard_disclaimers ? `<h3>Additional Disclaimers</h3><p>${appraiser.standard_disclaimers}</p>` : ''}
</div>

<h2>7. Appraiser's Certification</h2>
<p>I certify that, to the best of my knowledge and belief:</p>
<ul>
  <li>The statements of fact contained in this report are true and correct.</li>
  <li>The reported analyses, opinions, and conclusions are limited only by the stated assumptions and limiting conditions and are my personal, impartial, and unbiased professional work.</li>
  <li>I have no present or prospective interest in the property that is the subject of this report and no personal interest or bias with respect to the parties involved.</li>
  <li>My compensation is not contingent upon a predetermined value or direction in value that favors the cause of the client.</li>
  <li>My analyses, opinions, and conclusions were developed, and this report has been prepared, in conformity with professional appraisal practice standards applicable to this assignment.</li>
</ul>
<p style="margin-top: 20pt;"><strong>Appraiser:</strong> ${appraiser.full_name}<br>
<strong>Firm:</strong> ${appraiser.firm}<br>
${appraiser.license_no ? `<strong>License No.:</strong> ${appraiser.license_no}<br>` : ''}
${appraiser.affiliations && appraiser.affiliations.length > 0 ? `<strong>Affiliations:</strong> ${appraiser.affiliations.join(', ')}<br>` : ''}
<strong>Date:</strong> ${appraisal.report_date}</p>

${bibliography.length > 0 ? `
<h2>8. Bibliography</h2>
${bibliography.map(b => `<p class="comp-entry">${b.entry}</p>`).join('')}
` : ''}

</body>
</html>
  `.trim();
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const url = new URL(req.url);
    const appraisalId = url.searchParams.get('id');
    const format = url.searchParams.get('format') || 'html';

    if (!appraisalId) {
      return new Response(JSON.stringify({ error: 'Missing appraisal ID' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data: appraisal, error: appraisalError } = await supabase
      .from('appraisals')
      .select('*')
      .eq('id', appraisalId)
      .maybeSingle();

    if (appraisalError || !appraisal) {
      return new Response(JSON.stringify({ error: 'Appraisal not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data: appraiser } = await supabase
      .from('appraisers')
      .select('*')
      .eq('id', appraisal.appraiser_id)
      .maybeSingle();

    const { data: artworks } = await supabase
      .from('artworks')
      .select('*')
      .eq('appraisal_id', appraisalId)
      .order('created_at', { ascending: true });

    const { data: comps } = await supabase
      .from('comps')
      .select('*')
      .eq('appraisal_id', appraisalId)
      .order('sale_date', { ascending: false });

    const { data: bibliography } = await supabase
      .from('bibliography_entries')
      .select('*')
      .eq('appraisal_id', appraisalId)
      .order('created_at', { ascending: true });

    const html = generateHTMLReport(
      appraisal as Appraisal,
      appraiser as Appraiser,
      (artworks || []) as Artwork[],
      (comps || []) as Comp[],
      (bibliography || []) as BibEntry[]
    );

    if (format === 'html') {
      return new Response(html, {
        headers: {
          ...corsHeaders,
          'Content-Type': 'text/html',
          'Content-Disposition': `inline; filename="${appraisal.report_title.replace(/[^a-z0-9]/gi, '_')}.html"`,
        },
      });
    }

    return new Response(JSON.stringify({ html }), {
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json',
      },
    });

  } catch (error) {
    console.error('Error generating report:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to generate report', details: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});