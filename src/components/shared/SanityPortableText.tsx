import { urlFor } from '@/sanity/lib/image';
import type { PortableTextComponents } from 'next-sanity';
import Image from 'next/image';
import Link from 'next/link';
import { SectionTitle } from './SectionTitle';
import { TbFlowerFilled } from 'react-icons/tb';

export const SanityPortableText: PortableTextComponents = {
  types: {
    imageWithAlt: (props) =>
      props.value ? (
        <div className="relative h-75 w-75">
          <Image
            src={urlFor(props.value).format('webp').url()}
            alt={props.value?.alt ?? ''}
            fill
            loading="lazy"
            sizes="(max-width: 300px) 66vw"
            className="mx-auto object-cover"
          />
        </div>
      ) : null,
  },

  marks: {
    link: ({ value, children }) => {
      const rel = !value.href.startsWith('/')
        ? 'noreferrer noopener'
        : undefined;

      return (
        <Link
          href={value.href}
          rel={rel}
          className="text-accent underline underline-offset-2"
        >
          {children}
        </Link>
      );
    },

    strong: ({ children }) => <span className="font-semibold">{children}</span>,
    em: ({ children }) => <span className="italic">{children}</span>,
  },

  list: {
    number: ({ children }) => <ol className="list-inside">{children}</ol>,
    bullet: ({ children }) => <ul className="list-inside">{children}</ul>,
  },

  listItem: {
    number: ({ children }) => (
      <li className="marker:text-accent">{children}</li>
    ),
    bullet: ({ children }) => (
      <li className="marker:text-accent flex list-none items-center gap-x-1">
        <span className="text-accent">
          <TbFlowerFilled aria-hidden />
        </span>
        {children}
      </li>
    ),
  },

  block: {
    normal: ({ children }) => <p>{children}</p>,
    h1: ({ children }) => (
      <SectionTitle as="h1" size="sm">
        {children}
      </SectionTitle>
    ),
    h2: ({ children }) => (
      <SectionTitle as="h2" size="sm">
        {children}
      </SectionTitle>
    ),
    h3: ({ children }) => (
      <SectionTitle as="h3" size="sm">
        {children}
      </SectionTitle>
    ),
    h4: ({ children }) => (
      <SectionTitle as="h4" size="sm">
        {children}
      </SectionTitle>
    ),
    h5: ({ children }) => (
      <SectionTitle as="h5" size="sm">
        {children}
      </SectionTitle>
    ),
    h6: ({ children }) => (
      <SectionTitle as="h6" size="sm">
        {children}
      </SectionTitle>
    ),
  },
};
