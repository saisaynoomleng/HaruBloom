import { TbFlowerFilled } from 'react-icons/tb';
import { defaultComponents, type Components } from 'streamdown';

const DefaultH1 = defaultComponents.h1;
const DefaultH2 = defaultComponents.h2;
const DefaultH3 = defaultComponents.h3;
const DefaultH4 = defaultComponents.h4;
const DefaultH5 = defaultComponents.h5;
const DefaultH6 = defaultComponents.h6;

const DefaultP = defaultComponents.p;
const DefaultStrong = defaultComponents.strong;

const DefaultLi = defaultComponents.li;
const DefaultOl = defaultComponents.ol;
const DefaultUl = defaultComponents.ul;

export const StreamdownComponents: Components = {
  ol: (props) => <DefaultOl {...props} className="list-inside" />,
  ul: (props) => <DefaultUl {...props} className="list-inside" />,
  li: (props) => (
    <DefaultLi
      {...props}
      className="marker:text-accent flex list-none items-center gap-x-1"
    >
      <span className="text-accent">
        <TbFlowerFilled aria-hidden className="size-4" />
      </span>
      {props.children}
    </DefaultLi>
  ),

  h1: (props) => <DefaultH1 {...props} className="font-header" />,
  h2: (props) => <DefaultH2 {...props} className="font-header" />,
  h3: (props) => <DefaultH3 {...props} className="font-header" />,
  h4: (props) => <DefaultH4 {...props} className="font-header" />,
  h5: (props) => <DefaultH5 {...props} className="font-header" />,
  h6: (props) => <DefaultH6 {...props} className="font-header" />,

  p: (props) => <DefaultP {...props} />,

  strong: (props) => (
    <DefaultStrong {...props} className="text-accent font-semibold" />
  ),

  em: (props) => (
    <span {...props} className="italic">
      {props.children}
    </span>
  ),
};
