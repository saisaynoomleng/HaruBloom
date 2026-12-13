import React from 'react';
import { Button } from '../ui/button';
import { FaArrowLeft } from 'react-icons/fa';
import Link from 'next/link';

const BackToButton = ({ label, href }: { label: string; href: string }) => {
  return (
    <Button variant={'link'} className="group" asChild>
      <Link href={href} className="flex items-center gap-x-1">
        <span>
          <FaArrowLeft
            aria-hidden
            className="duration-200 group-hover:-translate-x-1"
          />
        </span>
        <span className="capitalize">Back to {label}</span>
      </Link>
    </Button>
  );
};

export default BackToButton;
