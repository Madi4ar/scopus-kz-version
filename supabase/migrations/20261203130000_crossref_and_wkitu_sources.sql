-- Источники статей для трёх журналов перечня без рабочего OAI-PMH (проверено 2026-12-03).

-- «Қазақстан фармациясы»: сайт на WordPress без OAI-PMH, но все статьи (945) с DOI
-- 10.53511/pharmkaz.* зарегистрированы в Crossref — харвестер берёт их оттуда по ISSN.
update journals set
  crawler_type = 'crossref',
  issn_print = '2310-6115',
  issn_online = '3006-0818',
  notes = 'Статьи из Crossref по ISSN 2310-6115 (OAI-PMH на сайте нет).'
where name = 'Қазақстан фармациясы';

-- WKRMJ издаётся Wolters Kluwer (Medknow), DOI 10.4103/wkrj.*, ISSN 3117-9789.
update journals set
  base_url = 'https://journals.lww.com/wkrj',
  platform = 'Wolters Kluwer',
  crawler_type = 'crossref',
  issn_online = '3117-9789',
  notes = 'Статьи из Crossref по ISSN 3117-9789.'
where name = 'West Kazakhstan Regenerative Medicine Journal (WKRMJ)';

-- Вестник ЗКИТУ: OJS отвечает 403 на небраузерный User-Agent, с браузерным OAI-PMH работает.
update journals set
  oai_endpoint = 'https://ojs.wkitu.kz/index.php/test/oai',
  crawler_type = 'oai_pmh',
  oai_browser_user_agent = true,
  notes = null
where name = 'Батыс Қазақстан инновациялық-технологиялық университетінің Хабаршысы';
