import { defineQuery } from 'next-sanity';

export const HEADER_QUERY = defineQuery(`*[_type == 'siteSetting'][0]{
  navLinks[]{
    _key,
    _type,
    label,
    href,
    isButton,
    isExternal,
    title,
    links[]{
      _key,
      label,
      href,
    }
  }
}`);

export const FOOTER_QUERY = defineQuery(`*[_type == 'siteSetting'][0]{
   footerText,
    "columns": footerColumns[]{
      _key,
      title,
      links[]{
        _key,
        href,
        label
      }
    },
  socialLinks[]{
    _key,
    platform,
    url
  }
}`);

export const ALL_PRICING_QUERY = defineQuery(`*[_type == 'pricing'
 && defined(slug.current)]
  | order(pricePerMonth){
  _id,
  name,
  "features": includedFeatures[],
  "price": pricePerMonth,
  excerpt,
  isFeatured
}`);

export const ALL_LEARNING_MODES_QUERY = defineQuery(`*[_type == 'learningMode'
 && defined(slug.current)]
  | order(_createdAt){
    _id,
    title,
    name,
    excerpt,
    features[],
    "imageUrl": imageUrl.asset->url,
    "imageAlt": imageUrl.alt,
    body
  }`);

export const ALL_CORRECTION_STYLES_QUERY =
  defineQuery(`*[_type == 'correctionStyle'
 && defined(slug.current)]
  | order(_createdAt){
    _id,
    title,
    name,
    excerpt,
    features[],
    "imageUrl": imageUrl.asset->url,
    "imageAlt": imageUrl.alt,
    body
  }`);

export const ALL_BLOGS_QUERY = defineQuery(`*[_type == 'blog'
 && defined(slug.current)]
  | order(publishedAt){
  _id,
  name,
  "slug": slug.current,
  publishedAt,
  "category": category->name,
  minRead,
  "imageUrl": imageUrl.asset->url,
  "imageAlt": imageUrl.alt,
  excerpt
 }`);

export const BLOG_QUERY = defineQuery(`*[_type == 'blog'
  && defined(slug.current)
  && slug.current == $slug][0]{
    name,
    publishedAt,
    "imageUrl": imageUrl.asset->url,
    "imageAlt": imageUrl.alt,
    "category": category->name,
    minRead,
    body,
    "relatedBlogs": *[_type == 'blog'
                     && references(^.category._ref)
                     && _id != ^._id]
                      | order(publishedAt){
                      _id,
                      name,
                      "slug": slug.current,
                      publishedAt,
                      "category": category->name,
                      minRead,
                      "imageUrl": imageUrl.asset->url,
                      "imageAlt": imageUrl.alt,
                      excerpt
                     },
    "seo": seo{
      "title": metaTitle,
      "description": metaDescription,
      "imageUrl": ogImage.asset->url
    }
  } 
`);

export const ALL_FAQS_QUERY = defineQuery(`*[_type == 'faqs'
 && defined(slug.current)]{
  _id,
  name,
  faqs[]{
    _key,
    "question": title,
    "answer": body
  }
 }`);

export const COMPANY_PAGE_QUERY = defineQuery(`*[_type == 'page'
 && defined(slug.current)
 && slug.current == $slug
 && type == 'utility'][0]{
  "seoTitle": seo.metaTitle,
  "seoDescription": seo.metaDescription,
  body
 }`);

export const ALL_COMPANY_PAGES = defineQuery(`*[_type == 'page'
 && defined(slug.current)
 && type == 'utility']{
   "slug": slug.current
 }`);

export const ABOUT_PAGE_QUERY = defineQuery(`{
  "seo": *[_type == 'page'
          && defined(slug.current)
          && slug.current == 'about'][0]{
            "title": seo.metaTitle,
            "description": seo.metaDescription
          },
  "page": {
    "mode": {
      "total": count(*[_type == "learningMode" && defined(slug.current)]),
      "titles": *[_type == "learningMode" && defined(slug.current)].title
    },
    "levels":{
      "total": 6,
      "titles": ["a1", "a2", "b1", "b2", "c1", "c2"]
    },
    "languages": {
      "total": 2,
      "titles": ["english", "burmese"]
    },
    "styles": {
      "total": count(*[_type == 'correctionStyle' && defined(slug.current)]),
      "titles": *[_type == 'correctionStyle' && defined(slug.current)].title,
    }
  }
}`);

export const HOME_PAGE_QUERY = defineQuery(`{
  "step": *[_type == 'marketingStep'
           && defined(slug.current)
           && slug.current == 'account-setup'][0]{
              steps[]{
                _key,
                body,
                "imageUrl": imageUrl.asset->url,
                "imageAlt": imageUrl.alt,
                step,
                title
              }
           },
  "pricing": *[_type == 'pricing'
              && defined(slug.current)]
              | order(pricePerMonth asc){
                _id,
                name,
                "features": includedFeatures[],
                "price": pricePerMonth,
                excerpt,
                isFeatured
              },
  "faqs": *[_type == 'faqs'
           && defined(slug.current)
           && slug.current == 'getting-started-faqs'][0]{
            _id,
            name,
            faqs[]{
              _key,
              "question": title,
              "answer": body
            }
          }
}`);

export const PRICING_PAGE_QUERY = defineQuery(`{
  "seo": *[_type == 'page'
          && defined(slug.current)
          && type == 'main'
          && slug.current == 'pricing'][0]{
            "seoTitle": seo.metaTitle,
            "seoDescription": seo.metaDescription
          },
  "pricings": *[_type == 'pricing'
               && defined(slug.current)]
                | order(pricePerMonth){
                _id,
                name,
                "features": includedFeatures[],
                "price": pricePerMonth,
                excerpt,
                isFeatured
              }
}`);

export const CONTACT_US_PAGE_QUERY = defineQuery(`*[_type == 'page'
  && defined(slug.current)
  && type == 'main'
  && slug.current == 'contact-us'][0]{
    "seoTitle": seo.metaTitle,
    "seoDescription": seo.metaDescription
  }`);

export const BLOG_PAGE_QUERY = defineQuery(`{
  "categories": *[_type == 'category'
                 && defined(slug.current)]{
                    _id,
                    name,
                    "slug": slug.current
                 },
  "seo": *[_type == 'page'
          && defined(slug.current)
          && type == 'main'
          && slug.current == 'blogs'][0]{
            "title": seo.metaTitle,
            "description": seo.metaDescription
          },
  "blogsNewest": *[_type == 'blog'
                  && defined(slug.current)
                  && (!defined($category) || category._ref in *[_type == 'category' && slug.current == $category]._id)
                ] | order(publishedAt desc){ 
                  _id,
                  name,
                  "slug": slug.current,
                  publishedAt,
                  "category": category->name,
                  minRead,
                  "imageUrl": imageUrl.asset->url,
                  "imageAlt": imageUrl.alt,
                  excerpt
              },
  "blogsOldest": *[_type == 'blog'
                  && defined(slug.current)
                   && (!defined($category) || category._ref in *[_type == 'category' && slug.current == $category]._id)
                  ] | order(publishedAt asc){ 
                  _id,
                  name,
                  "slug": slug.current,
                  publishedAt,
                  "category": category->name,
                  minRead,
                  "imageUrl": imageUrl.asset->url,
                  "imageAlt": imageUrl.alt,
                  excerpt
                },
}`);

export const FAQS_PAGE_QUERY = defineQuery(`{
   "seo": *[_type == 'page'
          && defined(slug.current)
          && slug.current == 'faqs'][0]{
            "title": seo.metaTitle,
            "description": seo.metaDescription
          },
    "faqs": *[_type == 'faqs'
             && defined(slug.current)]
             | order(_createdAt){
              _id,
              name,
              faqs[]{
                _key,
                "question": title,
                "answer": body
              }
             },
    "names": *[_type == 'faqs'
             && defined(slug.current)].name
}`);

export const BLOOM_PAGE_QUERY = defineQuery(`{
  "seo": *[_type == 'page'
          && defined(slug.current)
          && slug.current == 'bloom'][0]{
            "title": seo.metaTitle,
            "description": seo.metaDescription
          },
  "steps": *[_type == 'marketingStep'
            && defined(slug.current)
            && slug.current == 'chat-setup'][0]{
              steps[]{
                _key,
                body,
                hasButton,
                title,
                cta,
                step,
                "imageUrl": imageUrl.asset->url,
                "imageAlt": imageUrl.alt,
              }
            },
  "learningModes": *[_type == 'learningMode'
                     && defined(slug.current)]
                      | order(_createdAt){
                        _id,
                        title,
                        name,
                        excerpt,
                        features[],
                        "imageUrl": imageUrl.asset->url,
                        "imageAlt": imageUrl.alt,
                        body
                      },
  "correctionStyles": *[_type == 'correctionStyle'
                         && defined(slug.current)]
                          | order(_createdAt){
                            _id,
                            title,
                            name,
                            excerpt,
                            features[],
                            "imageUrl": imageUrl.asset->url,
                            "imageAlt": imageUrl.alt,
                            body
                          }
}`);

export const TESTIMONIAL_PAGE_QUERY = defineQuery(`{
  "seo": *[_type == 'page'
          && defined(slug.current)
          && slug.current == 'testimonials'][0]{
            "title": seo.metaTitle,
            "description": seo.metaDescription
          },
}`);

export const MAIN_PAGE_METADATA_QUERY = defineQuery(`*[_type == 'page'
  && type == 'main'
  && slug.current == $pageName
][0]{
  "title": seo.metaTitle,
  "description": seo.metaDescription,
  "noIndex": !!seo.noIndex,
  "ogImage": coalesce(seo.ogImage.asset->url, '')
}`);
