'use client';

import { useGetUserTags } from '@/hooks/user/bloomtags.hook';
import type { ActionResponse } from '@/lib/types';
import { AiOutlineTags } from 'react-icons/ai';

import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Loading } from '../shared/Loading';
import { IoClose } from 'react-icons/io5';
import { useRouter } from 'next/navigation';

type TagSelectorProps = {
  className?: string;
  tagId?: string | null;
  addAction: (tagId: string) => Promise<ActionResponse>;
  removeAction: () => Promise<ActionResponse>;
};

const TagSelector = ({
  className,
  tagId,
  addAction,
  removeAction,
}: TagSelectorProps) => {
  const { data: tags, isLoading, isError } = useGetUserTags();
  const router = useRouter();

  const hasTag = tags?.some((tag) => tag.id === tagId) ?? false;
  const currentTag = tags?.find((tag) => tag.id === tagId);

  if (isLoading) {
    return (
      <Button variant="outline" disabled className={className}>
        <Loading />
      </Button>
    );
  }

  if (isError) {
    return (
      <Button variant="outline" disabled className={className}>
        Tags unavailable
      </Button>
    );
  }

  if (hasTag) {
    return (
      <div
        className="flex items-center gap-x-2 rounded-lg border pl-2"
        style={{ borderColor: currentTag?.colorCode }}
      >
        <p>Bloom Tag: {currentTag?.name}</p>
        <Button
          variant="destructive"
          className={className}
          onClick={removeAction}
        >
          <span>
            <IoClose />
          </span>
        </Button>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className={className}>
          <AiOutlineTags aria-hidden="true" />
          Add Tag
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        {!tags?.length ? (
          <DropdownMenuGroup>
            <DropdownMenuLabel>You don't have any tags yet.</DropdownMenuLabel>
            <DropdownMenuItem
              onSelect={() => {
                router.push('/user/bloomtags');
              }}
            >
              Create Tag
            </DropdownMenuItem>
          </DropdownMenuGroup>
        ) : (
          <DropdownMenuGroup>
            <DropdownMenuLabel>Tags</DropdownMenuLabel>

            {tags.map((tag) => (
              <DropdownMenuItem key={tag.id} onSelect={() => addAction(tag.id)}>
                {tag.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default TagSelector;
