insert into public.blog_posts
  (id, title, slug, category, excerpt, content, published, published_at)
values
  (
    '00000000-0000-4000-8000-000000000101',
    '[SAMPLE] A reflection on personal growth',
    'sample-reflection-personal-growth',
    'Sample',
    'Placeholder only. Replace with reviewed, approved editorial content.',
    'SAMPLE CONTENT — Replace this placeholder with an original, reviewed article before launch.',
    true,
    now()
  ),
  (
    '00000000-0000-4000-8000-000000000102',
    '[SAMPLE DRAFT] Discipline — topic to be confirmed',
    'sample-draft-discipline',
    'Sample',
    'Draft placeholder only; not intended for publication.',
    'SAMPLE DRAFT — Add verified content before publishing.',
    false,
    null
  ),
  (
    '00000000-0000-4000-8000-000000000103',
    '[SAMPLE DRAFT] Endurance — topic to be confirmed',
    'sample-draft-endurance',
    'Sample',
    'Draft placeholder only; not intended for publication.',
    'SAMPLE DRAFT — Add verified content before publishing.',
    false,
    null
  )
on conflict (id) do nothing;

-- TODO: Confirm the date, location, distance/result, and official details before publication.
insert into public.achievements
  (id, category, title, subtitle, date_label, distance_or_result, location, story, lesson, is_upcoming, is_featured, sort_order)
values
  (
    '00000000-0000-4000-8000-000000000201',
    'running',
    '100 km self-supported run in Dubai',
    'SAMPLE PLACEHOLDER — verify event details before publishing.',
    'TBD',
    'TBD',
    'TBD',
    'TODO: Replace with a verified account of the event.',
    'TBD',
    false,
    true,
    10
  ),
  (
    '00000000-0000-4000-8000-000000000202',
    'running',
    'Jebel Jais 100-mile ultra',
    'SAMPLE PLACEHOLDER — planned challenge; confirm participation and details.',
    'TBD',
    'TBD',
    'TBD',
    'Upcoming challenge placeholder. Confirm event and date before publishing.',
    'TBD',
    true,
    false,
    20
  ),
  (
    '00000000-0000-4000-8000-000000000203',
    'speaking',
    'Speaking engagement — TBD',
    'SAMPLE PLACEHOLDER',
    'TBD',
    'TBD',
    'TBD',
    'TODO: Add a verified speaking engagement before publishing.',
    'TBD',
    false,
    false,
    30
  ),
  (
    '00000000-0000-4000-8000-000000000204',
    'certificates',
    'Certificate — TBD',
    'SAMPLE PLACEHOLDER',
    'TBD',
    'TBD',
    'TBD',
    'TODO: Add a verified certificate and issuing details before publishing.',
    'TBD',
    false,
    false,
    40
  )
on conflict (id) do nothing;

-- TODO: Replace the example.com URLs with verified media URLs before publishing.
insert into public.media_items
  (id, title, type, url, thumbnail_url, published, sort_order)
values
  (
    '00000000-0000-4000-8000-000000000301',
    '[SAMPLE PLACEHOLDER] Podcast link TBD',
    'podcast',
    'https://example.com/replace-before-publishing',
    null,
    false,
    10
  ),
  (
    '00000000-0000-4000-8000-000000000302',
    '[SAMPLE PLACEHOLDER] Interview link TBD',
    'interview',
    'https://example.com/replace-before-publishing',
    null,
    false,
    20
  )
on conflict (id) do nothing;
