import { supabase } from './supabase';

export async function seedDatabase() {
  const { data: existingAppraisers } = await supabase.from('appraisers').select('id').limit(1);

  if (existingAppraisers && existingAppraisers.length > 0) {
    return;
  }

  const { data: appraiser } = await supabase
    .from('appraisers')
    .insert([
      {
        email: 'appraiser@curatedcapital.com',
        full_name: 'John Smith',
        license_no: 'AAA-12345',
        affiliations: ['AAA', 'USPAP Certified'],
        phone: '(555) 123-4567',
        firm: 'Curated Capital Group LLC',
        address: '123 Art Street, New York, NY 10001',
        jurisdiction: 'New York',
        standard_disclaimers: 'The appraiser did not personally inspect the property. Identification, attribution, condition, and provenance statements are based solely on photographs, descriptions, and documents supplied by the client and/or publicly available records. The appraiser has assumed—without independent verification—that such materials are complete, authentic, and accurate. No scientific testing, conservation examination, or legal due diligence was performed unless expressly stated.'
      }
    ])
    .select()
    .single();

  if (appraiser) {
    await supabase.from('clients').insert([
      {
        name: 'Sample Client',
        contact_email: 'client@example.com',
        contact_phone: '(555) 987-6543',
        address: '456 Collector Lane, Los Angeles, CA 90001'
      }
    ]);
  }

  console.log('Database seeded successfully');
}
