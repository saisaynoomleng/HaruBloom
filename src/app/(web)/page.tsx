import Image from 'next/image';

export default function Home() {
  return (
    <div>
      <h1 className="font-header text-fs-600 text-secondary font-bold">
        Hello world
      </h1>
      <p className="font-body text-brand-accent">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Culpa magni
        assumenda accusantium velit doloribus consequuntur eos quisquam itaque
        vel ullam!
      </p>
      <p className="text-brand-error">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi
        reprehenderit officia sequi qui veniam explicabo sed praesentium magni
        vel esse?
      </p>
    </div>
  );
}
