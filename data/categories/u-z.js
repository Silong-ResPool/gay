/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：标签工具（分类 id：u-z）
 * ══════════════════════════════════════════════════════════════
 *  【顺序】页面上的卡片顺序 = 下面数组从上到下的顺序。
 *          想调整顺序，把整段 { ... }, 剪切后粘到目标位置即可。
 *  【新增】复制任意一段 { ... }, 粘贴后改文字。每段之间用英文逗号隔开。
 *  【符号】引号、逗号、冒号一律用英文输入法的 " , :
 *
 *  【字段说明】
 *    title  条目标题（必填）
 *    url    跳转链接（必填；还没确定就留空 ""，页面显示“链接待填写”，不要编网址）
 *    desc   简介（必填，可以留空 ""；卡片最多显示两行）
 *    icon   图标（选填）：图标名（见 README 里的图标列表），
 *           或图片路径，如 "assets/img/icons/xx.png"；留空时用标题首字做字母徽标
 *    cover  封面图路径（选填），在详情面板和图片结果里显示
 *    tags   标签数组（选填），如 ["免费", "高清"]，参与站内搜索
 *    note   站点卡第三行的附加说明（选填）；不写时显示链接域名
 *  还可以自行添加字段（如 author: "某某"），详情面板会原样列出，页面不会出错。
 *
 *  【路径】图片等文件路径一律以 index.html 所在文件夹为起点填写。
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-z.js
 */

SL_DATA.category("u-z", [
  { title: "W3C", url: "https://www.w3.org", desc: "W3C", tags: ["权威"] },
  { title: "ISO", url: "https://www.iso.org", desc: "ISO", tags: ["权威"] },
  { title: "IEC", url: "https://www.iec.ch", desc: "IEC", tags: ["权威"] },
  { title: "ITU", url: "https://www.itu.int", desc: "ITU", tags: ["权威"] },
  { title: "IEEE Standards Association", url: "https://standards.ieee.org", desc: "IEEE Standards Association", tags: ["权威"] },
  { title: "IETF", url: "https://www.ietf.org", desc: "IETF", tags: ["权威"] },
  { title: "NIST", url: "https://www.nist.gov", desc: "NIST", tags: ["权威"] },
  { title: "ANSI", url: "https://www.ansi.org", desc: "ANSI", tags: ["权威"] },
  { title: "BSI Group", url: "https://www.bsigroup.com", desc: "BSI Group", tags: ["权威"] },
  { title: "DIN", url: "https://www.din.de", desc: "DIN", tags: ["权威"] },
  { title: "AFNOR", url: "https://www.afnor.org", desc: "AFNOR", tags: ["权威"] },
  { title: "NISO", url: "https://www.niso.org", desc: "NISO", tags: ["权威"] },
  { title: "EDItEUR", url: "https://www.editeur.org", desc: "EDItEUR", tags: ["权威"] },
  { title: "Book Industry Study Group", url: "https://www.bisg.org", desc: "Book Industry Study Group", tags: ["权威"] },
  { title: "IFLA", url: "https://www.ifla.org", desc: "IFLA", tags: ["权威"] },
  { title: "American Library Association", url: "https://www.ala.org", desc: "American Library Association", tags: ["权威"] },
  { title: "Special Libraries Association", url: "https://www.sla.org", desc: "Special Libraries Association", tags: ["权威"] },
  { title: "ISKO", url: "https://www.isko.org", desc: "ISKO", tags: ["权威"] },
  { title: "Dublin Core Metadata Initiative", url: "https://www.dublincore.org", desc: "Dublin Core Metadata Initiative", tags: ["权威"] },
  { title: "Schema.org", url: "https://schema.org", desc: "Schema.org", tags: ["权威"] },
  { title: "Open Graph Protocol", url: "https://ogp.me", desc: "Open Graph Protocol", tags: ["权威"] },
  { title: "Microformats", url: "https://microformats.org", desc: "Microformats", tags: ["权威"] },
  { title: "JSON-LD", url: "https://json-ld.org", desc: "JSON-LD", tags: ["权威"] },
  { title: "IIIF", url: "https://iiif.io", desc: "IIIF", tags: ["权威"] },
  { title: "CIDOC CRM", url: "https://www.cidoc-crm.org", desc: "CIDOC CRM", tags: ["权威"] },
  { title: "Europeana", url: "https://www.europeana.eu", desc: "Europeana", tags: ["权威"] },
  { title: "Digital Public Library of America", url: "https://dp.la", desc: "Digital Public Library of America", tags: ["权威"] },
  { title: "Library of Congress", url: "https://www.loc.gov", desc: "Library of Congress", tags: ["权威"] },
  { title: "OCLC", url: "https://www.oclc.org", desc: "OCLC", tags: ["权威"] },
  { title: "WorldCat", url: "https://www.worldcat.org", desc: "WorldCat", tags: ["权威"] },
  { title: "Open Library", url: "https://openlibrary.org", desc: "Open Library", tags: ["权威"] },
  { title: "Internet Archive", url: "https://archive.org", desc: "Internet Archive", tags: ["权威"] },
  { title: "Wikidata", url: "https://www.wikidata.org", desc: "Wikidata", tags: ["权威"] },
  { title: "Wikimedia Commons", url: "https://commons.wikimedia.org", desc: "Wikimedia Commons", tags: ["权威"] },
  { title: "Wikipedia", url: "https://www.wikipedia.org", desc: "Wikipedia", tags: ["权威"] },
  { title: "DBpedia", url: "https://www.dbpedia.org", desc: "DBpedia", tags: ["权威"] },
  { title: "GeoNames", url: "https://www.geonames.org", desc: "GeoNames", tags: ["权威"] },
  { title: "German National Library", url: "https://www.dnb.de", desc: "German National Library", tags: ["权威"] },
  { title: "VIAF", url: "https://viaf.org", desc: "VIAF", tags: ["权威"] },
  { title: "ISNI", url: "https://www.isni.org", desc: "ISNI", tags: ["权威"] },
  { title: "ORCID", url: "https://orcid.org", desc: "ORCID", tags: ["权威"] },
  { title: "Crossref", url: "https://www.crossref.org", desc: "Crossref", tags: ["权威"] },
  { title: "DataCite", url: "https://datacite.org", desc: "DataCite", tags: ["权威"] },
  { title: "OpenAIRE", url: "https://www.openaire.eu", desc: "OpenAIRE", tags: ["权威"] },
  { title: "Research Organization Registry", url: "https://ror.org", desc: "Research Organization Registry", tags: ["权威"] },
  { title: "DOI Foundation", url: "https://www.doi.org", desc: "DOI Foundation", tags: ["权威"] },
  { title: "Handle System", url: "https://www.handle.net", desc: "Handle System", tags: ["权威"] },
  { title: "ISBN International", url: "https://www.isbn-international.org", desc: "ISBN International", tags: ["权威"] },
  { title: "ISAN", url: "https://www.isan.org", desc: "ISAN", tags: ["权威"] },
  { title: "ISWC", url: "https://www.iswc.org", desc: "ISWC", tags: ["权威"] },
  { title: "OBO Foundry", url: "https://obofoundry.org", desc: "OBO Foundry", tags: ["权威"] },
  { title: "BioPortal", url: "https://bioportal.bioontology.org", desc: "BioPortal", tags: ["权威"] },
  { title: "Protege", url: "https://protege.stanford.edu", desc: "Protege", tags: ["权威"] },
  { title: "Taxonomy Strategies", url: "https://taxonomystrategies.com", desc: "Taxonomy Strategies", tags: ["权威"] },
  { title: "Hedden Information Management", url: "https://www.hedden-information.com", desc: "Hedden Information Management", tags: ["权威"] },
  { title: "Access Innovations", url: "https://www.accessinn.com", desc: "Access Innovations", tags: ["权威"] },
  { title: "Synaptica", url: "https://www.synaptica.com", desc: "Synaptica", tags: ["权威"] },
  { title: "PoolParty", url: "https://www.poolparty.biz", desc: "PoolParty", tags: ["权威"] },
  { title: "Ontotext", url: "https://www.ontotext.com", desc: "Ontotext", tags: ["权威"] },
  { title: "Stardog", url: "https://www.stardog.com", desc: "Stardog", tags: ["权威"] },
  { title: "Neo4j", url: "https://neo4j.com", desc: "Neo4j", tags: ["权威"] },
  { title: "Apache Jena", url: "https://jena.apache.org", desc: "Apache Jena", tags: ["权威"] },
  { title: "Elastic", url: "https://www.elastic.co", desc: "Elastic", tags: ["权威"] },
  { title: "OpenSearch", url: "https://opensearch.org", desc: "OpenSearch", tags: ["权威"] },
  { title: "Algolia", url: "https://www.algolia.com", desc: "Algolia", tags: ["权威"] },
  { title: "Meilisearch", url: "https://www.meilisearch.com", desc: "Meilisearch", tags: ["权威"] },
  { title: "Typesense", url: "https://typesense.org", desc: "Typesense", tags: ["权威"] },
  { title: "Vespa", url: "https://vespa.ai", desc: "Vespa", tags: ["权威"] },
  { title: "Weaviate", url: "https://weaviate.io", desc: "Weaviate", tags: ["权威"] },
  { title: "Pinecone", url: "https://www.pinecone.io", desc: "Pinecone", tags: ["权威"] },
  { title: "Milvus", url: "https://milvus.io", desc: "Milvus", tags: ["权威"] },
  { title: "Qdrant", url: "https://qdrant.tech", desc: "Qdrant", tags: ["权威"] },
  { title: "Haystack", url: "https://haystack.deepset.ai", desc: "Haystack", tags: ["权威"] },
  { title: "LangChain", url: "https://www.langchain.com", desc: "LangChain", tags: ["权威"] },
  { title: "LlamaIndex", url: "https://www.llamaindex.ai", desc: "LlamaIndex", tags: ["权威"] },
  { title: "Merriam-Webster", url: "https://www.merriam-webster.com", desc: "Merriam-Webster", tags: ["权威"] },
  { title: "Oxford English Dictionary", url: "https://www.oed.com", desc: "Oxford English Dictionary", tags: ["权威"] },
  { title: "Oxford Languages", url: "https://languages.oup.com", desc: "Oxford Languages", tags: ["权威"] },
  { title: "Cambridge Dictionary", url: "https://dictionary.cambridge.org", desc: "Cambridge Dictionary", tags: ["权威"] },
  { title: "Collins Dictionary", url: "https://www.collinsdictionary.com", desc: "Collins Dictionary", tags: ["权威"] },
  { title: "Wiktionary", url: "https://www.wiktionary.org", desc: "Wiktionary", tags: ["权威"] },
  { title: "WordNet", url: "https://wordnet.princeton.edu", desc: "WordNet", tags: ["权威"] },
  { title: "BabelNet", url: "https://babelnet.org", desc: "BabelNet", tags: ["权威"] },
  { title: "ConceptNet", url: "https://conceptnet.io", desc: "ConceptNet", tags: ["权威"] },
  { title: "FrameNet", url: "https://framenet.icsi.berkeley.edu", desc: "FrameNet", tags: ["权威"] },
  { title: "Universal Dependencies", url: "https://universaldependencies.org", desc: "Universal Dependencies", tags: ["权威"] },
  { title: "Glottolog", url: "https://glottolog.org", desc: "Glottolog", tags: ["权威"] },
  { title: "Ethnologue", url: "https://www.ethnologue.com", desc: "Ethnologue", tags: ["权威"] },
  { title: "SIL International", url: "https://www.sil.org", desc: "SIL International", tags: ["权威"] },
  { title: "Unicode Consortium", url: "https://www.unicode.org", desc: "Unicode Consortium", tags: ["权威"] },
  { title: "IANA", url: "https://www.iana.org", desc: "IANA", tags: ["权威"] },
  { title: "The Linguist List", url: "https://linguistlist.org", desc: "The Linguist List", tags: ["权威"] },
  { title: "Euralex", url: "https://euralex.org", desc: "Euralex", tags: ["权威"] },
  { title: "Dictionary Society of North America", url: "https://dsna-dictionaries.org", desc: "Dictionary Society of North America", tags: ["权威"] },
  { title: "Wikisource", url: "https://wikisource.org", desc: "Wikisource", tags: ["权威"] },
  { title: "Project Gutenberg", url: "https://www.gutenberg.org", desc: "Project Gutenberg", tags: ["权威"] },
  { title: "HathiTrust", url: "https://www.hathitrust.org", desc: "HathiTrust", tags: ["权威"] },
  { title: "JSTOR", url: "https://www.jstor.org", desc: "JSTOR", tags: ["权威"] },
  { title: "Semantic Scholar", url: "https://www.semanticscholar.org", desc: "Semantic Scholar", tags: ["权威"] },
  { title: "Zotero", url: "https://www.zotero.org", desc: "Zotero", tags: ["权威"] },
]);
